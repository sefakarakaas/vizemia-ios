// App Store Connect'teki durumu okur (yalnız okur, hiçbir şey değiştirmez):
// sürümlerin durumu, yayın türü, hangi ülkelerde satışta olduğu, mağaza adresi.
// "Onay geldi ama mağazada yok" sorusunun cevabı buradan çıkar.
// Ortam: ASC_KEY_ID, ASC_ISSUER_ID, ASC_KEY_P8 (gizli değerler yazdırılmaz).
import { createPrivateKey, sign } from 'node:crypto';

const BUNDLE = 'com.vizemia.app';
const keyId = String(process.env.ASC_KEY_ID || '').trim();
const issuer = String(process.env.ASC_ISSUER_ID || '').trim();
const anahtar = createPrivateKey({ key: String(process.env.ASC_KEY_P8 || '').trim() + '\n', format: 'pem' });

const b64 = (x) => Buffer.from(typeof x === 'string' ? x : JSON.stringify(x)).toString('base64url');
const simdi = Math.floor(Date.now() / 1000);
const govde = `${b64({ alg: 'ES256', kid: keyId, typ: 'JWT' })}.${b64({ iss: issuer, iat: simdi, exp: simdi + 600, aud: 'appstoreconnect-v1' })}`;
const jwt = `${govde}.${sign('sha256', Buffer.from(govde), { key: anahtar, dsaEncoding: 'ieee-p1363' }).toString('base64url')}`;

async function sor(yol) {
  const r = await fetch(`https://api.appstoreconnect.apple.com/${yol}`, { headers: { Authorization: `Bearer ${jwt}` } });
  let j = {};
  try { j = await r.json(); } catch { /* boş */ }
  if (r.status !== 200) console.log(`! ${yol.split('?')[0]} → ${r.status} ${j.errors?.[0]?.detail || j.errors?.[0]?.title || ''}`);
  return r.status === 200 ? j : null;
}

// Apple'ın durum adlarının Türkçesi (App Store Connect'teki karşılığıyla).
const durumlar = {
  READY_FOR_SALE: 'Satışta (mağazada)',
  READY_FOR_DISTRIBUTION: 'Satışta (mağazada)',
  PENDING_DEVELOPER_RELEASE: 'Onaylandı — sizin "Yayınla" demeniz bekleniyor',
  PENDING_APPLE_RELEASE: 'Onaylandı — Apple yayınlıyor',
  PROCESSING_FOR_APP_STORE: 'Onaylandı — mağazaya hazırlanıyor (genelde 24 saate kadar)',
  PROCESSING_FOR_DISTRIBUTION: 'Onaylandı — mağazaya hazırlanıyor (genelde 24 saate kadar)',
  WAITING_FOR_REVIEW: 'İnceleme sırasında bekliyor',
  IN_REVIEW: 'İnceleniyor',
  REJECTED: 'Reddedildi',
  METADATA_REJECTED: 'Bilgileri reddedildi',
  DEVELOPER_REJECTED: 'Sizin tarafınızdan geri çekildi',
  PREPARE_FOR_SUBMISSION: 'Hazırlanıyor (gönderilmedi)',
  DEVELOPER_REMOVED_FROM_SALE: 'Satıştan kaldırıldı (sizin tarafınızdan)',
  REMOVED_FROM_SALE: 'Satıştan kaldırıldı',
};

const apps = await sor(`v1/apps?filter[bundleId]=${BUNDLE}&fields[apps]=name,bundleId,primaryLocale`);
const app = apps?.data?.[0];
if (!app) { console.log(`::error::${BUNDLE} bulunamadı`); process.exit(1); }
console.log(`Uygulama: ${app.attributes.name} (Apple kimliği ${app.id})`);
console.log(`Mağaza adresi: https://apps.apple.com/tr/app/id${app.id}`);

const surumler = await sor(`v1/apps/${app.id}/appStoreVersions?limit=5&fields[appStoreVersions]=versionString,appStoreState,appVersionState,releaseType,earliestReleaseDate,createdDate,platform`);
console.log('\nSürümler:');
for (const v of surumler?.data || []) {
  const a = v.attributes;
  const d = a.appVersionState || a.appStoreState;
  console.log(`  ${a.versionString} (${a.platform}): ${durumlar[d] || d}  [${d}]`);
  console.log(`     yayın türü: ${a.releaseType || '-'}${a.earliestReleaseDate ? `, en erken ${a.earliestReleaseDate}` : ''}`);
}

// Hangi ülkelerde satışta (Pricing and Availability).
const bul = await sor(`v1/apps/${app.id}/appAvailabilityV2`);
if (bul?.data) {
  console.log(`\nYeni ülkelere otomatik: ${bul.data.attributes?.availableInNewTerritories ? 'evet' : 'hayır'}`);
  const ulkeler = [];
  let yol = `v2/appAvailabilities/${bul.data.id}/territoryAvailabilities?limit=200&include=territory`;
  while (yol) {
    const s = await sor(yol);
    if (!s) break;
    for (const t of s.data || []) ulkeler.push({ ulke: t.relationships?.territory?.data?.id || t.id, ...t.attributes });
    const n = s.links?.next;
    yol = n ? n.replace('https://api.appstoreconnect.apple.com/', '') : null;
  }
  const acik = ulkeler.filter((u) => u.available);
  console.log(`Satışta olduğu ülke sayısı: ${acik.length} / ${ulkeler.length}${acik.length && acik.length <= 15 ? ` (${acik.map((u) => u.ulke).join(', ')})` : ''}`);
  const tr = ulkeler.find((u) => u.ulke === 'TUR');
  if (tr) console.log(`Türkiye: ${tr.available ? 'açık' : 'KAPALI'}; durum: ${(tr.contentStatuses || []).join(', ') || '-'}${tr.releaseDate ? `; çıkış ${tr.releaseDate}` : ''}`);
  else console.log('Türkiye ülke listesinde yok.');
} else {
  console.log('\nÜlke bilgisi okunamadı (Pricing and Availability henüz kaydedilmemiş olabilir).');
}

// Fiyat (ücretsiz mi, ayarlanmış mı).
const fiyat = await sor(`v1/apps/${app.id}/appPriceSchedule`);
console.log(`\nFiyat planı: ${fiyat?.data ? 'var' : 'YOK (Pricing and Availability → fiyat seçilmemiş)'}`);
