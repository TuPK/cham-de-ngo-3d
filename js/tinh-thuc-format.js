(function (global) {
  'use strict';
  var ns = global.ChamDeNgo = global.ChamDeNgo || {};

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /**
   * Chuẩn hóa tiêu đề nếu người viết dán toàn chữ IN HOA (ALL CAPS),
   * giữ nguyên các tiêu đề đã viết hoa/thường bình thường.
   */
  function formatTitle(rawTitle) {
    var s = String(rawTitle || '').trim();
    if (!s) return '';
    var letters = s.replace(/[^A-Za-zÀ-ỹ]/g, '');
    if (letters.length < 12) return s;
    var upperCount = 0;
    for (var i = 0; i < letters.length; i++) {
      var ch = letters[i];
      if (ch === ch.toLocaleUpperCase('vi-VN') && ch !== ch.toLocaleLowerCase('vi-VN')) {
        upperCount++;
      }
    }
    if (upperCount / letters.length < 0.8) return s;

    var lower = s.toLocaleLowerCase('vi-VN');
    return lower.replace(/(^|[:.!?—–-]\s+)([a-zà-ỹ])/g, function (_, prefix, ch) {
      return prefix + ch.toLocaleUpperCase('vi-VN');
    });
  }

  /**
   * Tách một đoạn văn dài thành mảng câu hoàn chỉnh.
   */
  function splitSentences(text) {
    var clean = String(text || '').replace(/\s+/g, ' ').trim();
    if (!clean) return [];
    var raw = clean.match(/[^.!?…]+(?:[.!?…]+["”’)]*|$)/g);
    if (!raw) return [clean];
    var out = [];
    raw.forEach(function (part) {
      var p = part.trim();
      if (!p) return;
      // Gộp lại nếu mảnh quá ngắn do viết tắt (ví dụ "1.", "TS.", "PGS.")
      if (out.length && p.length < 18 && !/[.!?…]$/.test(p)) {
        out[out.length - 1] += ' ' + p;
      } else {
        out.push(p);
      }
    });
    return out;
  }

  /**
   * Tự động chia một khối văn bản dài (không có dòng trống) thành các đoạn
   * thoáng mắt 2–3 câu (~180–280 ký tự), giữ nhịp đọc tự nhiên.
   */
  function autoChunkLongParagraph(text) {
    var clean = String(text || '').replace(/\s+/g, ' ').trim();
    if (!clean) return [];
    if (clean.length < 280) return [clean];

    var sentences = splitSentences(clean);
    if (sentences.length <= 3) return [clean];

    var chunks = [];
    var buf = [];
    var bufLen = 0;

    for (var i = 0; i < sentences.length; i++) {
      var sent = sentences[i];
      var remaining = sentences.length - i;

      // Nếu câu mới mở đầu ý chuyển tiếp mạnh (nhưng/bởi vì/hãy/đừng vội/khi...) và buffer đã đủ dài -> ngắt đoạn
      var isTransition = /^(Nhưng|Tuy nhiên|Bởi vì|Vì vậy|Do đó|Hãy |Đừng |Khi chưa|Khi biết|Thật ra|Thực ra|Trong )/i.test(sent);
      if (buf.length >= 2 && (bufLen >= 210 || (isTransition && bufLen >= 135)) && remaining >= 2) {
        chunks.push(buf.join(' '));
        buf = [sent];
        bufLen = sent.length;
        continue;
      }

      buf.push(sent);
      bufLen += sent.length + 1;

      if (buf.length >= 3 && bufLen >= 200 && remaining > 2) {
        chunks.push(buf.join(' '));
        buf = [];
        bufLen = 0;
      }
    }
    if (buf.length) chunks.push(buf.join(' '));
    return chunks;
  }

  function isBulletLine(line) {
    return /^\s*(?:[-*•▪▫▸‣–—]\s+)/.test(line);
  }

  function isOrderedLine(line) {
    return /^\s*\d+[.)]\s+/.test(line);
  }

  function isHeadingLine(line) {
    return /^\s*#{2,3}\s+/.test(line);
  }

  function isQuoteLine(line) {
    return /^\s*>\s?/.test(line);
  }

  function isDividerLine(line) {
    return /^\s*(?:---|===|\*\*\*|✦)\s*$/.test(line);
  }

  /**
   * Chuẩn hóa văn bản thô thành danh sách các block có cấu trúc:
   * { type: 'h2'|'h3'|'quote'|'ul'|'ol'|'hr'|'p', text?, items? }
   */
  function parseBlocks(rawText) {
    var normalized = String(rawText || '').replace(/\r\n?/g, '\n').trim();
    if (!normalized) return [];

    var rawSections = normalized.split(/\n\s*\n/);
    var blocks = [];

    rawSections.forEach(function (sec) {
      var lines = sec.split('\n').map(function (l) { return l.trim(); }).filter(Boolean);
      if (!lines.length) return;

      var i = 0;
      while (i < lines.length) {
        var line = lines[i];

        if (isDividerLine(line)) {
          blocks.push({ type: 'hr' });
          i++;
          continue;
        }

        if (isHeadingLine(line)) {
          var level = /^\s*###\s+/.test(line) ? 'h3' : 'h2';
          blocks.push({ type: level, text: line.replace(/^\s*#{2,3}\s+/, '').trim() });
          i++;
          continue;
        }

        if (isQuoteLine(line)) {
          var qLines = [];
          while (i < lines.length && isQuoteLine(lines[i])) {
            qLines.push(lines[i].replace(/^\s*>\s?/, '').trim());
            i++;
          }
          blocks.push({ type: 'quote', text: qLines.join('\n') });
          continue;
        }

        if (isBulletLine(line)) {
          var ulItems = [];
          while (i < lines.length && isBulletLine(lines[i])) {
            ulItems.push(lines[i].replace(/^\s*[-*•▪▫▸‣–—]\s+/, '').trim());
            i++;
          }
          blocks.push({ type: 'ul', items: ulItems });
          continue;
        }

        if (isOrderedLine(line)) {
          var olItems = [];
          while (i < lines.length && isOrderedLine(lines[i])) {
            olItems.push(lines[i].replace(/^\s*\d+[.)]\s+/, '').trim());
            i++;
          }
          blocks.push({ type: 'ol', items: olItems });
          continue;
        }

        // Gom các dòng văn xuôi liên tiếp cho đến khi gặp loại block khác
        var pLines = [];
        while (
          i < lines.length &&
          !isDividerLine(lines[i]) &&
          !isHeadingLine(lines[i]) &&
          !isQuoteLine(lines[i]) &&
          !isBulletLine(lines[i]) &&
          !isOrderedLine(lines[i])
        ) {
          pLines.push(lines[i]);
          i++;
        }

        // Nếu có nhiều dòng đơn (người dùng nhấn Enter 1 lần để xuống đoạn), giữ riêng từng dòng nếu đủ dài
        if (pLines.length > 1) {
          pLines.forEach(function (pl) {
            autoChunkLongParagraph(pl).forEach(function (chunk) {
              blocks.push({ type: 'p', text: chunk });
            });
          });
        } else {
          autoChunkLongParagraph(pLines[0]).forEach(function (chunk) {
            blocks.push({ type: 'p', text: chunk });
          });
        }
      }
    });

    return blocks;
  }

  /**
   * Format inline Markdown nhẹ nhàng: **in đậm**, *in nghiêng*, "câu nhấn"
   */
  function formatInline(text) {
    var html = escapeHtml(text);
    html = html.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    html = html.replace(/(^|[\s(])\*([^*\n]+)\*(?=[\s).,!?:;]|$)/g, '$1<em>$2</em>');
    return html;
  }

  /**
   * Render nội dung bài đọc thành HTML chuẩn biên tập dễ đọc.
   */
  function renderProseHtml(rawText) {
    var blocks = parseBlocks(rawText);
    if (!blocks.length) return '';

    var firstParaSeen = false;
    return blocks.map(function (b) {
      if (b.type === 'h2') {
        return '<h3 class="tt-prose-h2">' + formatInline(b.text) + '</h3>';
      }
      if (b.type === 'h3') {
        return '<h4 class="tt-prose-h3">' + formatInline(b.text) + '</h4>';
      }
      if (b.type === 'hr') {
        return '<div class="tt-prose-divider" aria-hidden="true"><span>✦</span></div>';
      }
      if (b.type === 'quote') {
        return '<blockquote class="tt-prose-quote">' + formatInline(b.text).replace(/\n/g, '<br>') + '</blockquote>';
      }
      if (b.type === 'ul') {
        return '<ul class="tt-prose-ul">' +
          b.items.map(function (it) { return '<li>' + formatInline(it) + '</li>'; }).join('') +
        '</ul>';
      }
      if (b.type === 'ol') {
        return '<ol class="tt-prose-ol">' +
          b.items.map(function (it) { return '<li>' + formatInline(it) + '</li>'; }).join('') +
        '</ol>';
      }
      var cls = !firstParaSeen ? ' class="tt-prose-lead"' : '';
      firstParaSeen = true;
      return '<p' + cls + '>' + formatInline(b.text) + '</p>';
    }).join('');
  }

  /**
   * Nếu bài viết chưa điền mục "Câu trích dẫn", tự trích 1 câu đắt giá nhất
   * (ưu tiên câu chiêm nghiệm ngắn gọn hoặc câu kết) để làm điểm nhấn thị giác.
   */
  function getDisplayQuote(post) {
    if (post && post.quote && String(post.quote).trim()) {
      return String(post.quote).trim();
    }
    var blocks = parseBlocks(post && post.content);
    // Ưu tiên block trích dẫn có sẵn trong nội dung
    var qBlock = blocks.find(function (b) { return b.type === 'quote' && b.text.length >= 25; });
    if (qBlock) return qBlock.text.replace(/\n/g, ' ');

    var plain = blocks.filter(function (b) { return b.type === 'p'; }).map(function (b) { return b.text; }).join(' ');
    var sents = splitSentences(plain);
    if (sents.length < 3) return '';

    // Ưu tiên câu có chiều dài đẹp (65–200 ký tự) ở nửa sau bài (thường là câu đúc kết)
    var best = '';
    for (var i = sents.length - 1; i >= Math.floor(sents.length / 2); i--) {
      var s = sents[i].replace(/\*\*/g, '').replace(/\*/g, '').trim();
      if (s.length >= 65 && s.length <= 210) {
        best = s;
        break;
      }
    }
    if (!best) {
      for (var j = 0; j < sents.length; j++) {
        var s2 = sents[j].replace(/\*\*/g, '').replace(/\*/g, '').trim();
        if (s2.length >= 55 && s2.length <= 210) {
          best = s2;
          break;
        }
      }
    }
    return best;
  }

  /**
   * Tạo đoạn tóm tắt ngắn gọn (2–3 câu, tối đa ~240 ký tự) cho thẻ Hero nổi bật
   * để không bao giờ đổ cả bức tường chữ ra trang chủ.
   */
  function getHeroExcerpt(post, displayedQuote) {
    var blocks = parseBlocks(post && post.content);
    var paras = blocks.filter(function (b) { return b.type === 'p'; }).map(function (b) {
      return b.text.replace(/\*\*/g, '').replace(/\*/g, '').trim();
    });
    if (!paras.length) return '';

    var first = paras[0];
    var normQuote = String(displayedQuote || '').trim();
    if (normQuote && first === normQuote && paras.length > 1) {
      first = paras[1];
    }

    var sents = splitSentences(first);
    var out = '';
    for (var i = 0; i < sents.length; i++) {
      var candidate = out ? (out + ' ' + sents[i]) : sents[i];
      if (candidate.length > 240 && out) break;
      out = candidate;
      if (out.length >= 150) break;
    }
    if (out.length > 260) {
      out = out.slice(0, 255).replace(/\s+\S*$/, '') + '…';
    }
    return out;
  }

  /**
   * Tự động chuẩn hóa văn bản thô ngay trong ô soạn thảo Admin:
   * chia đoạn thoáng mắt bằng dòng trống giữa các đoạn.
   */
  function autoFormatEditorText(rawText) {
    var blocks = parseBlocks(rawText);
    return blocks.map(function (b) {
      if (b.type === 'h2') return '## ' + b.text;
      if (b.type === 'h3') return '### ' + b.text;
      if (b.type === 'hr') return '---';
      if (b.type === 'quote') return b.text.split('\n').map(function (l) { return '> ' + l; }).join('\n');
      if (b.type === 'ul') return b.items.map(function (it) { return '- ' + it; }).join('\n');
      if (b.type === 'ol') return b.items.map(function (it, idx) { return (idx + 1) + '. ' + it; }).join('\n');
      return b.text;
    }).join('\n\n');
  }

  ns.TinhThucFormat = {
    formatTitle: formatTitle,
    parseBlocks: parseBlocks,
    renderProseHtml: renderProseHtml,
    getDisplayQuote: getDisplayQuote,
    getHeroExcerpt: getHeroExcerpt,
    autoFormatEditorText: autoFormatEditorText
  };
})(window);
