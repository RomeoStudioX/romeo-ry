# Romeo Hack — الموقع

هذا مجلد الموقع جاهز للنشر على GitHub Pages. **لا تحذف ولا تعدّل أي ملف غير `site-config.json`.**

## كيف تحدّث روابط الهاكات (بدون كود وبدون نقاط)

1. افتح ملف `site-config.json` هنا في GitHub
2. اضغط أيقونة القلم ✏️ (Edit this file)
3. غيّر الرابط اللي تبيه
4. اضغط **Commit changes**
5. انتظر من 30 ثانية إلى دقيقة، وحدّث صفحة الموقع — التعديل يظهر

## محتوى `site-config.json`

| الحقل | معناه |
|---|---|
| `socials.discord` | رابط سيرفر الديسكورد (المربّع الكبير «متجمع روميو» + زر الديسكورد في الترحيب) |
| `socials.youtube` / `socials.tiktok` | روابط اليوتيوب والتيك توك |
| `apps.delta-ios.version` | رقم إصدار هاك الآيفون (يظهر على البطاقة) |
| `apps.delta-ios.installUrl` | رابط التثبيت على الآيفون (يبدأ بـ `itms-services://`) |
| `apps.delta-ios.directUrl` | رابط تحميل ملف IPA المباشر |
| `apps.delta-ios.guaranteedUrl` | وجهة زر «تثبيت بضمانه» |
| `apps.delta-ios.working` | `true` = يعمل الآن / `false` = لا يعمل |
| `apps.delta-android.installUrl` | رابط تحميل APK |
| `apps.delta-android.mirrorUrl` | الرابط الاحتياطي |

## قواعد مهمة

- لا تحذف علامات التنصيص `"` ولا الأقواس `{ }` ولا الفواصل `,`
- أي حقل تحذفه → يرجع للقيمة الأصلية تلقائياً (ما يخرب الموقع)
- الملف لو صار فيه خطأ كتابي، الموقع يفتح بالإعدادات الافتراضية وما يبيض

## ملفات لا تلمسها

`index.html` · `assets/` · `brand/` · `generated/` · `icon-*.png` · `favicon*` · `manifest.webmanifest` · `sw.js` · `.nojekyll`

`.nojekyll` ضروري جداً — لا تحذفه.

## أيقونة الجوال (webclip)

`romeo.mobileconfig` فيه رابط موقعك القديم. لتحديثه: افتح الملف، دوّر على `https://romeo-apps-k4m7.web.zaka.live` واستبدلها برابطك الجديد، بعدين Commit.
