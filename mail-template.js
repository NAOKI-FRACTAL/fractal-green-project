// メールのリンク（mailto:）に、件名に合わせた本文のひな形を入れる。
// 本文を直すときは、このファイルだけを直す。
(function () {
  var NL = '\r\n';
  var PHOTO = '※ 写真があれば、添付してお送りください（パワコンの表示や、気になる箇所など）。' + NL +
              '　扉を開けたり、配線に触れたりせず、外から撮れる範囲でお願いします。';

  var TEMPLATES = {
    general: [
      '【発電所の場所】（市町村まで）：',
      '【発電所の規模】（例：低圧・50kW未満）：',
      '【ご相談の内容・困っていること】：',
      '',
      '【お名前】：',
      '',
      PHOTO
    ],
    urgent: [
      '【発電所の場所】（市町村まで）：',
      '【止まっているもの】（発電・通信・パワコンの表示など）：',
      '【いつごろから】：',
      '【パワコンの表示・エラーの番号】（分かれば）：',
      '',
      '【お名前】：',
      '',
      PHOTO
    ],
    partner: [
      '【会社名・ご担当者名】：',
      '【ご依頼の内容】：',
      '【地域・時期】：'
    ],
    optout: [
      '【発電事業者名、または発電所の所在地】：'
    ]
  };

  function pick(subject) {
    if (subject.indexOf('駆け付け') !== -1) return TEMPLATES.urgent;
    if (subject.indexOf('協力会社') !== -1) return TEMPLATES.partner;
    if (subject.indexOf('ご案内の停止') !== -1) return TEMPLATES.optout;
    return TEMPLATES.general;
  }

  function apply() {
    var links = document.querySelectorAll('a[href^="mailto:"]');
    for (var i = 0; i < links.length; i++) {
      var a = links[i];
      var href = a.getAttribute('href');
      if (/[?&]body=/.test(href)) continue;
      var subject = '';
      var m = href.match(/[?&]subject=([^&]*)/);
      if (m) { try { subject = decodeURIComponent(m[1]); } catch (e) {} }
      if (!subject) {
        subject = 'お問い合わせ';
        href += (href.indexOf('?') === -1 ? '?' : '&') + 'subject=' + encodeURIComponent(subject);
      }
      var body = pick(subject).join(NL) + NL;
      a.setAttribute('href', href + '&body=' + encodeURIComponent(body));
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', apply);
  } else {
    apply();
  }
})();
