const defaultData = {
  "الجسم": [
    { "word": "أودم", "translation": "وجه" },
    { "word": "زاو", "translation": "شعر" },
    { "word": "أبلاو", "translation": "حاجب" },
    { "word": "طيط", "translation": "عين" },
    { "word": "تينجار", "translation": "أنف" },
    { "word": "إيمي", "translation": "فم" },
    { "word": "تيغماس", "translation": "أسنان" },
    { "word": "إيلس", "translation": "لسان" },
    { "word": "تاكرومت", "translation": "رقبة" },
    { "word": "فوش", "translation": "يد" },
    { "word": "دار", "translation": "رجل" }
  ],
  "الضمائر": [
    { "word": "نشين", "translation": "أنا" },
    { "word": "نشنا", "translation": "نحن" },
    { "word": "شكين", "translation": "أنت للمذكر" },
    { "word": "شمين", "translation": "أنت للمؤنث" },
    { "word": "نَتٌّا", "translation": "هو" },
    { "word": "نَتات", "translation": "هي" },
    { "word": "نَتنين", "translation": "هما" }
  ],
  "الأوقات": [
    { "word": "أشو", "translation": "يوم" },
    { "word": "سْمانت", "translation": "أسبوع" },
    { "word": "يور", "translation": "شهر" },
    { "word": "أسقاس", "translation": "سنة" },
    { "word": "غابسا", "translation": "الصباح" },
    { "word": "دقاس  G", "translation": "المساء" },
    { "word": "ضقيد G", "translation": "الليل" },
    { "word": "أسناط ", "translation": "الأمس" },
    { "word": "أشًّا", "translation": "الغد" },
    { "word": "ساعت", "translation": "ساعة" },
    { "word": "ازقن ساعات  G", "translation": "نصف ساعة" },
    { "word": "دقيقت", "translation": "دقيقة" },
    { "word": "ايمارو", "translation": "الأن" },
    { "word": "تفاصكا أشا", "translation": "العيد غدا" }
  ],
  "الأقارب": [
    { "word": "بابا", "translation": "الأب" },
    { "word": "نانا", "translation": "الأم" },
    { "word": "امٍِي / آرا", "translation": "الإبن " },
    { "word": "أمَّا", "translation": "الأخ" },
    { "word": "أوتْما", "translation": "الأخت" },
    { "word": "حَدْ", "translation": "الإنسان أو شخص ما" }
  ],
  "الأشياء": [
    { "word": "تافياست", "translation": "القارورة" }
  ],
  "الملابس": [
    { "word": "اسراويل", "translation": "السروال" },
    { "word": "تريكو", "translation": "القميص" },
    { "word": "الشورط", "translation": "الشورط" },
    { "word": "تريحيت", "translation": "الحذاء" },
    { "word": "انقاشير", "translation": "التقاشر" },
    { "word": "الربة", "translation": "الربة / الفستان" },
    { "word": "القفالي", "translation": "الأزرار" }
  ],
  "الحيوانات": [
    { "word": "أيدي", "translation": "الكلب أكرمكم الله" },
    { "word": "أغُول", "translation": "الحمار أكرمكم الله" },
    { "word": "أتْبير", "translation": "الحمام" },
    { "word": "أجديد", "translation": "عصفور" },
    { "word": "موص", "translation": "القط" }
  ],
  "في المنزل": [
    { "word": "تدارت", "translation": "المنزل" },
    { "word": "ايكومار", "translation": "الغرفة" },
    { "word": "كوزينة", "translation": "المطبخ" },
    { "word": "مورو", "translation": "الحائط" },
    { "word": "تاوورت", "translation": "الباب" },
    { "word": "التاقة", "translation": "النافذة" },
    { "word": "تَشونان", "translation": "السلم / الدرج" },
    { "word": "انج", "translation": "السطح" },
    { "word": "تالا", "translation": "الحنفية" },
    { "word": "اكات", "translation": "السرير" },
    { "word": "تيكيمت", "translation": "الوسادة" },
    { "word": "ادان", "translation": "الغطاء" },
    { "word": "طاولت", "translation": "الطاولة" }
  ],
  "الصفات": [
    { "word": "أيبها", "translation": "جميل" },
    { "word": "أجعلوك", "translation": "كبير" },
    { "word": "أكشيش", "translation": "صغير" },
    { "word": "يقوى", "translation": "شجاع" },
    { "word": "يحوى", "translation": "جبان" },
    { "word": "يقوى", "translation": "قوي" },
    { "word": "أجيوار", "translation": "سمين" },
    { "word": "أزداد", "translation": "رقيق" },
    { "word": "أزقرار G", "translation": "طويل" },
    { "word": "أقزول", "translation": "قصير" }
  ],
  "التحيات": [
    { "word": "ماكتلين", "translation": "كيف الحال" }
  ]
};

let data = {};
if (localStorage.getItem("amazighData")) {
  data = JSON.parse(localStorage.getItem("amazighData"));
} else {
  data = defaultData;
  localStorage.setItem("amazighData", JSON.stringify(data));
  alert("📥 تم تحميل البيانات الافتراضية لأول مرة!");
}


const urlParams = new URLSearchParams(window.location.search);
const currentGroup = urlParams.get("group");

document.getElementById("groupTitle").textContent = currentGroup;
const wordList = document.getElementById("wordList");
const wordInput = document.getElementById("wordInput");
const translationInput = document.getElementById("translationInput");

function saveData() {
  localStorage.setItem("amazighData", JSON.stringify(data));
}

function renderWords() {
  wordList.innerHTML = "";
  const words = (data[currentGroup] || []);
  words.forEach((item, index) => {
    const row = document.createElement("div");
    row.className = "word-row";

    const translationField = document.createElement("input");
    translationField.value = item.translation;
    translationField.onchange = () =>
      updateWord(index, wordField.value.trim(), translationField.value.trim());

    const wordField = document.createElement("input");
    wordField.value = item.word;
    wordField.onchange = () =>
      updateWord(index, wordField.value.trim(), translationField.value.trim());

    row.appendChild(translationField);
    row.appendChild(wordField);
    wordList.appendChild(row);
  });
}

function updateWord(index, newWord, newTranslation) {
  const old = data[currentGroup][index];
  if (newWord === old.word && newTranslation === old.translation) return;

  const confirmEdit = confirm("هل تريد حقا تغيير الكلمة ؟");
  if (!confirmEdit) {
    renderWords();
    return;
  }

  data[currentGroup][index] = { word: newWord, translation: newTranslation };
  saveData();
  renderWords();
}

function addWord() {
  const word = wordInput.value.trim();
  const translation = translationInput.value.trim();
  if (!word || !translation) return;

  if (!data[currentGroup]) data[currentGroup] = [];
  data[currentGroup].push({ word, translation });
  saveData();

  wordInput.value = "";
  translationInput.value = "";
  renderWords();
}

renderWords();
