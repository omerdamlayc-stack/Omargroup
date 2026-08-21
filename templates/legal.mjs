// OMAR GROUP — yasal sayfalar (KVKK, gizlilik, çerez, aydınlatma) + 404
// NOT: Bu metinler kurumsal şablon niteliğindedir ve yayına alınmadan önce
// hukuk müşaviri tarafından şirket unvanı, adres ve süreç bilgileriyle
// doğrulanmalıdır. showDraftBadges açıkken sayfalarda TASLAK rozeti görünür.
import { esc, t } from '../lib/util.mjs';
import { mark } from '../lib/art.mjs';
import { ROUTES } from '../lib/routes.mjs';
import { page, pageHero, breadcrumbSchema, draftBadge, arrow } from './layout.mjs';

function legalPage(ctx, { routeKey, label, desc, sectionsHtml }) {
  const { lang, i18n } = ctx;
  const crumbs = [{ name: t(i18n.nav.home, lang), url: ROUTES.home[lang] }, { name: label }];
  const reviewNote =
    lang === 'tr'
      ? 'Bu metin şablon niteliğindedir; şirket unvanı, adres ve süreç detayları eklenerek hukuk incelemesinden geçirildikten sonra yayına alınmalıdır.'
      : 'This text is a template; it should be published after legal review, with company title, address and process details added.';
  const body = `
${pageHero(ctx, {
    kicker: lang === 'tr' ? 'Yasal' : 'Legal',
    title: esc(label),
    crumbs,
    extra: ctx.site.showDraftBadges ? `<div data-reveal>${draftBadge(ctx)}</div>` : ''
  })}
<section class="section">
  <div class="container">
    <div class="prose" data-reveal style="max-width:52rem">
      ${sectionsHtml}
      ${ctx.site.showDraftBadges ? `<p class="badge-pending" style="margin-top:1.5rem">${esc(reviewNote)}</p>` : ''}
    </div>
  </div>
</section>`;
  return page(ctx, { title: label, desc, body, schemas: [breadcrumbSchema(ctx, crumbs)] });
}

const h = (x) => `<h2 style="font-size:1.35rem">${esc(x)}</h2>`;
const p = (x) => `<p>${esc(x)}</p>`;
const ul = (items) => `<ul>${items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>`;

/* ── KVKK ──────────────────────────────────────────────────────── */
export function kvkk(ctx) {
  const { lang, i18n } = ctx;
  const label = t(i18n.footer.kvkk, lang) + (lang === 'tr' ? ' Politikası' : ' Policy');
  const trBody = [
    p('OMAR GROUP bünyesindeki şirketler ("Grup"); 6698 sayılı Kişisel Verilerin Korunması Kanunu ("KVKK") ve ilgili mevzuata tam uyum sağlamayı, kişisel verilerin güvenliğini kurumsal bir öncelik olarak ele almayı taahhüt eder.'),
    h('Temel İlkelerimiz'),
    ul([
      'Hukuka ve dürüstlük kurallarına uygun işleme',
      'Doğru ve gerektiğinde güncel tutma',
      'Belirli, açık ve meşru amaçlarla işleme',
      'İşlendikleri amaçla bağlantılı, sınırlı ve ölçülü olma',
      'Mevzuatın öngördüğü veya amacın gerektirdiği süre kadar muhafaza etme'
    ]),
    h('Veri Güvenliği'),
    p('Grup; kişisel verilere yetkisiz erişimi önlemek amacıyla erişim yetkilendirmesi, şifreleme, kayıt (log) tutma ve düzenli denetim dâhil olmak üzere gerekli teknik ve idari tedbirleri uygular.'),
    h('İlgili Kişi Hakları'),
    p('KVKK’nın 11. maddesi kapsamındaki haklarınızı (bilgi talep etme, düzeltme, silme, itiraz vb.) kullanmak için İletişim sayfamız üzerinden bize başvurabilirsiniz. Başvurular mevzuatta öngörülen süre içinde yanıtlanır.')
  ].join('');
  const enBody = [
    p('The companies within OMAR GROUP (the "Group") are committed to full compliance with Turkish Personal Data Protection Law No. 6698 ("KVKK") and related legislation, treating personal data security as a corporate priority.'),
    h('Our Core Principles'),
    ul([
      'Processing lawfully and in good faith',
      'Keeping data accurate and, where necessary, up to date',
      'Processing for specific, explicit and legitimate purposes',
      'Processing in a manner connected, limited and proportionate to those purposes',
      'Retaining data only as long as required by legislation or the purpose'
    ]),
    h('Data Security'),
    p('The Group applies the necessary technical and administrative measures — including access authorisation, encryption, logging and regular audits — to prevent unauthorised access to personal data.'),
    h('Data Subject Rights'),
    p('To exercise your rights under Article 11 of KVKK (information, rectification, erasure, objection, etc.), you may apply to us via our Contact page. Applications are answered within the period prescribed by legislation.')
  ].join('');
  return legalPage(ctx, {
    routeKey: 'kvkk',
    label,
    desc:
      lang === 'tr'
        ? 'OMAR GROUP KVKK politikası: kişisel verilerin işlenmesinde uyulan ilkeler, veri güvenliği tedbirleri ve ilgili kişi hakları.'
        : 'OMAR GROUP KVKK policy: principles for processing personal data, security measures and data subject rights.',
    sectionsHtml: lang === 'tr' ? trBody : enBody
  });
}

/* ── Gizlilik Politikası ───────────────────────────────────────── */
export function privacy(ctx) {
  const { lang, i18n } = ctx;
  const label = t(i18n.footer.privacy, lang);
  const trBody = [
    p('Bu Gizlilik Politikası; OMAR GROUP web sitesini ziyaret ettiğinizde hangi verilerin, hangi amaçlarla ve hangi hukuki sebeplerle işlendiğini açıklar.'),
    h('İşlenen Veriler'),
    ul([
      'İletişim formları aracılığıyla ilettiğiniz ad-soyad, e-posta, telefon ve mesaj içeriği',
      'Açık rızanıza bağlı olarak, anonimleştirilmiş site kullanım istatistikleri (analitik çerezler)',
      'Sunucu güvenliği için tutulan teknik kayıtlar'
    ]),
    h('Kullanım Amaçları'),
    ul([
      'Başvuru ve taleplerinizin yanıtlanması',
      'İş birliği ve tedarik süreçlerinin yürütülmesi',
      'Sitenin güvenliğinin ve performansının sağlanması'
    ]),
    h('Üçüncü Taraflarla Paylaşım'),
    p('Verileriniz; yalnızca hizmet aldığımız barındırma ve form altyapısı sağlayıcılarıyla, sözleşmesel güvenceler altında ve amaçla sınırlı olarak paylaşılır. Verileriniz hiçbir koşulda pazarlama amacıyla satılmaz.'),
    h('Saklama Süresi'),
    p('Form verileri, talebin sonuçlandırılmasından itibaren mevzuatın öngördüğü süre boyunca saklanır ve süre sonunda güvenli biçimde imha edilir.')
  ].join('');
  const enBody = [
    p('This Privacy Policy explains which data is processed, for which purposes and on which legal grounds, when you visit the OMAR GROUP website.'),
    h('Data Processed'),
    ul([
      'Name, email, phone and message content you submit via contact forms',
      'Subject to your consent, anonymised site usage statistics (analytics cookies)',
      'Technical records kept for server security'
    ]),
    h('Purposes of Use'),
    ul(['Responding to your applications and requests', 'Running partnership and sourcing processes', 'Ensuring site security and performance']),
    h('Sharing with Third Parties'),
    p('Your data is shared only with our hosting and form infrastructure providers, under contractual safeguards and limited to the purpose. Your data is never sold for marketing purposes.'),
    h('Retention'),
    p('Form data is retained for the period required by legislation after your request is concluded, then securely destroyed.')
  ].join('');
  return legalPage(ctx, {
    routeKey: 'privacy',
    label,
    desc:
      lang === 'tr'
        ? 'OMAR GROUP gizlilik politikası: web sitesinde işlenen veriler, kullanım amaçları, üçüncü taraf paylaşımı ve saklama süreleri.'
        : 'OMAR GROUP privacy policy: data processed on the website, purposes, third-party sharing and retention.',
    sectionsHtml: lang === 'tr' ? trBody : enBody
  });
}

/* ── Çerez Politikası ──────────────────────────────────────────── */
export function cookiePolicy(ctx) {
  const { lang, i18n } = ctx;
  const label = t(i18n.footer.cookiePolicy, lang);
  const trBody = [
    p('Bu politika, OMAR GROUP web sitesinde kullanılan çerezleri ve benzeri teknolojileri açıklar.'),
    h('Zorunlu Çerezler'),
    p('Sitenin temel işlevleri (dil tercihi, çerez tercihi kaydı, güvenlik) için gereklidir ve devre dışı bırakılamaz. Bu kayıtlar kimlik tespiti amacıyla kullanılmaz.'),
    h('Analitik Çerezler'),
    p('Yalnızca açık rızanız hâlinde yüklenir; site kullanımını anonim olarak ölçmemize yardımcı olur. Rızanızı istediğiniz an sayfa altındaki "Çerez Tercihleri" bağlantısından geri alabilirsiniz.'),
    h('Tercih Yönetimi'),
    p('Çerez tercihlerinizi sitedeki tercih panelinden veya tarayıcı ayarlarınızdan yönetebilirsiniz. Tarayıcıdan tüm çerezleri engellemeniz hâlinde sitenin bazı bölümleri beklendiği gibi çalışmayabilir.')
  ].join('');
  const enBody = [
    p('This policy explains the cookies and similar technologies used on the OMAR GROUP website.'),
    h('Strictly Necessary Cookies'),
    p('Required for core functions (language preference, consent record, security) and cannot be disabled. These records are not used to identify you.'),
    h('Analytics Cookies'),
    p('Loaded only with your explicit consent; they help us measure site usage anonymously. You can withdraw consent at any time via the "Cookie Preferences" link in the footer.'),
    h('Managing Preferences'),
    p('You can manage cookies via the on-site preference panel or your browser settings. If you block all cookies in your browser, parts of the site may not work as expected.')
  ].join('');
  return legalPage(ctx, {
    routeKey: 'cookiePolicy',
    label,
    desc:
      lang === 'tr'
        ? 'OMAR GROUP çerez politikası: zorunlu ve analitik çerezler, açık rıza ve tercih yönetimi.'
        : 'OMAR GROUP cookie policy: necessary and analytics cookies, consent and preference management.',
    sectionsHtml: lang === 'tr' ? trBody : enBody
  });
}

/* ── Aydınlatma Metni ──────────────────────────────────────────── */
export function disclosure(ctx) {
  const { lang, i18n } = ctx;
  const label = t(i18n.footer.disclosure, lang);
  const trBody = [
    p('Bu Aydınlatma Metni; KVKK’nın 10. maddesi uyarınca, veri sorumlusu sıfatıyla OMAR GROUP bünyesindeki ilgili grup şirketi tarafından yapılmaktadır.'),
    h('İşleme Amaçları ve Hukuki Sebepler'),
    ul([
      'İletişim, teklif ve başvuru taleplerinin yanıtlanması — sözleşmenin kurulması ve meşru menfaat',
      'Tedarikçi ve iş ortağı değerlendirme süreçleri — sözleşmenin kurulması ve ifası',
      'Kariyer başvurularının değerlendirilmesi — açık rıza',
      'Analitik ölçümleme — açık rıza'
    ]),
    h('Aktarım'),
    p('Kişisel verileriniz; yukarıdaki amaçlarla sınırlı olmak üzere, hizmet sağlayıcılarımıza ve yetkili kamu kurumlarına mevzuata uygun biçimde aktarılabilir.'),
    h('Toplama Yöntemi'),
    p('Verileriniz; web sitesi formları ve e-posta kanallarıyla, elektronik ortamda toplanır.'),
    h('Haklarınız'),
    p('KVKK’nın 11. maddesindeki haklarınıza ilişkin başvurularınızı İletişim sayfasındaki kanallar üzerinden yazılı olarak iletebilirsiniz.')
  ].join('');
  const enBody = [
    p('This Privacy Notice is provided pursuant to Article 10 of KVKK by the relevant OMAR GROUP company acting as data controller.'),
    h('Purposes and Legal Grounds'),
    ul([
      'Responding to contact, proposal and application requests — formation of contract and legitimate interest',
      'Supplier and partner evaluation processes — formation and performance of contract',
      'Evaluation of career applications — explicit consent',
      'Analytics measurement — explicit consent'
    ]),
    h('Transfers'),
    p('Limited to the purposes above, your personal data may be transferred to our service providers and to authorised public institutions in accordance with legislation.'),
    h('Collection Method'),
    p('Your data is collected electronically, via website forms and email channels.'),
    h('Your Rights'),
    p('You may submit applications regarding your rights under Article 11 of KVKK in writing via the channels on our Contact page.')
  ].join('');
  return legalPage(ctx, {
    routeKey: 'disclosure',
    label,
    desc:
      lang === 'tr'
        ? 'OMAR GROUP aydınlatma metni: kişisel verilerin işlenme amaçları, hukuki sebepler, aktarım ve ilgili kişi hakları.'
        : 'OMAR GROUP privacy notice: purposes of processing, legal grounds, transfers and data subject rights.',
    sectionsHtml: lang === 'tr' ? trBody : enBody
  });
}

/* ── 404 ───────────────────────────────────────────────────────── */
export function notFound(ctx) {
  const { lang, i18n } = ctx;
  const label = t(i18n.misc.notFoundTitle, lang);
  const body = `
<section class="hero" style="min-height:88svh">
  <div class="hero-bg">${ctx.art.atmosphere('group')}</div>
  <div class="container">
    <div class="hero-inner" style="justify-items:start">
      <span class="kicker kicker--bare">404</span>
      <h1 class="hero-title">${esc(label)}</h1>
      <p class="hero-sub">${esc(t(i18n.misc.notFoundText, lang))}</p>
      <div class="hero-actions">
        <a class="btn btn--gold" href="${ROUTES.home[lang]}">${esc(t(i18n.nav.home, lang))} ${arrow()}</a>
        <a class="btn" href="${ROUTES.contact[lang]}">${esc(t(i18n.nav.contact, lang))}</a>
      </div>
    </div>
  </div>
</section>`;
  return page(ctx, { title: label, desc: t(i18n.misc.notFoundText, lang), body });
}
