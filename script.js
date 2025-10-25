// ✅ رابط العرض CPA الحقيقي ديالك (بدليه بالرابط ديالك)
const CPA_OFFER_LINK = 'https://lakns.com/link?z=10092014&var={SOURCE_ID}&ymid={CLICK_ID}RE.com';

// ✅ رابط Google Apps Script ديالك (اللي عطيتيني)
const APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbziLzMRwJp_TJFoyBLyWgZaK5GvmoM-Z5T1OTLU3L29WLV5_GdcKMUbJMOdkB6jEPS9iA/exec';

document.addEventListener('DOMContentLoaded', function() {
    const gmailBtn = document.getElementById('gmail-btn');
    const registrationForm = document.getElementById('registration-form');

    // 👇 الزر ديال Gmail: كيبان اللوجيك ديال الضغط
    gmailBtn.addEventListener('click', function() {
        const emailInput = document.getElementById('email').value.trim();

        if (!emailInput) {
            alert('من فضلك أدخل بريدك الإلكتروني أولاً.');
            return;
        }

        // 👇 نسيفطو الإيميل للـ Google Sheet
        fetch(APPS_SCRIPT_URL, {
            method: 'POST',
            mode: 'no-cors',
            body: new FormData(registrationForm)
        })
        .then(() => {
            // 👇 من بعد الإرسال، نحولو المستخدم للـ CPA offer
            window.location.href = CPA_OFFER_LINK;
        })
        .catch(error => {
            console.error('خطأ أثناء الإرسال:', error);
            alert('وقع مشكل أثناء التسجيل، حاول مرة أخرى.');
        });
    });

    // 👇 معالجة الفورم العادية (احتياطي فقط)
    registrationForm.addEventListener('submit', function(e) {
        e.preventDefault();
        gmailBtn.click();
    });
});
