# راوي

أداة مجانية تحوّل النص العربي الفصيح إلى صوت داخل المتصفح. لا خادم ولا اشتراك، والنص لا يغادر جهازك.

فكرة وتطوير: أحمد، [قناة أحمد للتطوير](https://www.youtube.com/@Ahmed.tatwir).

- ثمانية أصوات اصطناعية: أربعة رجال وأربع نساء. ليست أصوات أشخاص حقيقيين.
- تشكيل تلقائي، ويمكنك تصحيح أي حركة بيدك.
- تحكم في السرعة والطبقة، وحفظ الصوت بصيغة WAV.

عند النشر، أخبر المستمع أن الصوت مولّد بالحاسوب.

## المصادر والرخص
- الصوت: [tiny-voca-arabic v2.1](https://huggingface.co/oddadmix/tiny-voca-arabic-v2.1)، Apache-2.0. الملف `qira.js` منقول من واجهته العربية إلى جافاسكربت.
- التشكيل: [libtashkeel](https://github.com/mush42/libtashkeel) و[arabic-diacritizer-models](https://huggingface.co/Muhammad7777/arabic-diacritizer-models)، MIT.
- التشغيل: [ONNX Runtime Web](https://github.com/microsoft/onnxruntime)، MIT.
