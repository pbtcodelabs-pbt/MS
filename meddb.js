/* میڈیسن شیلف — اسکینر کی مددگار فہرست (MS#017)
   عام ملنے والی دوائیوں کے نام، فارمولا، کمپنی اور استعمال۔ اسکین کے بعد نام پہچاننے میں مدد کے لیے ہے۔
   کمپنی جہاں پکی معلوم نہیں وہاں خالی چھوڑی ہے۔ آخری فیصلہ ہمیشہ ڈبے پر لکھی معلومات اور ڈاکٹر کا۔
   ہر لائن: [برانڈ, فارمولا (generic), کمپنی, قسم, استعمال] */
(() => {
  'use strict';
  const D = [
    // درد اور بخار
    ['Panadol', 'Paracetamol', 'GSK', 'گولی', 'بخار، سر درد، جسم درد'],
    ['Calpol', 'Paracetamol', 'GSK', 'سیرپ', 'بچوں کا بخار اور درد'],
    ['Hapacol', 'Paracetamol', '', 'سیرپ', 'بخار اور درد'],
    ['Disprin', 'Aspirin', 'Reckitt', 'گولی', 'سر درد، بخار، درد'],
    ['Brufen', 'Ibuprofen', 'Abbott', 'گولی', 'درد، سوجن، بخار'],
    ['Nurofen', 'Ibuprofen', 'Reckitt', 'گولی', 'سر درد، جسم درد، بخار'],
    ['Ponstan', 'Mefenamic Acid', 'Pfizer', 'کیپسول', 'درد، ماہواری کا درد، بخار'],
    ['Voltaren', 'Diclofenac', 'Novartis', 'گولی', 'جوڑوں اور پٹھوں کا درد'],
    ['Cataflam', 'Diclofenac Potassium', 'Novartis', 'گولی', 'تیز درد، سوجن'],
    ['Arinac', 'Ibuprofen + Pseudoephedrine', 'Abbott', 'گولی', 'نزلہ، زکام، ناک بند، بخار'],
    // اینٹی بائیوٹک
    ['Augmentin', 'Amoxicillin + Clavulanic Acid', 'GSK', 'گولی', 'بیکٹیریا کے انفیکشن'],
    ['Amoxil', 'Amoxicillin', 'GSK', 'کیپسول', 'بیکٹیریا کے انفیکشن'],
    ['Flagyl', 'Metronidazole', 'Sanofi', 'گولی', 'پیٹ کے انفیکشن، اسہال، دانت کا انفیکشن'],
    ['Septran', 'Co-trimoxazole', 'GSK', 'گولی', 'پیشاب اور سانس کے انفیکشن'],
    ['Zithromax', 'Azithromycin', 'Pfizer', 'گولی', 'گلے، سینے اور جلد کے انفیکشن'],
    ['Klaricid', 'Clarithromycin', 'Abbott', 'گولی', 'سانس اور گلے کے انفیکشن'],
    ['Ciprobay', 'Ciprofloxacin', 'Bayer', 'گولی', 'پیشاب اور پیٹ کے انفیکشن'],
    ['Rocephin', 'Ceftriaxone', 'Roche', 'انجکشن', 'شدید انفیکشن'],
    ['Velosef', 'Cephradine', '', 'کیپسول', 'بیکٹیریا کے انفیکشن'],
    // معدہ
    ['Risek', 'Omeprazole', 'Getz Pharma', 'کیپسول', 'تیزابیت، معدے کی جلن، السر'],
    ['Gaviscon', 'Sodium Alginate + Antacid', 'Reckitt', 'سیرپ', 'سینے کی جلن، تیزابیت'],
    ['Colofac', 'Mebeverine', 'Abbott', 'گولی', 'پیٹ کا درد، مروڑ، آنتوں کی تکلیف'],
    ['Buscopan', 'Hyoscine Butylbromide', '', 'گولی', 'پیٹ کا درد اور مروڑ'],
    ['Motilium', 'Domperidone', '', 'گولی', 'متلی، الٹی، پیٹ بھاری پن'],
    ['Imodium', 'Loperamide', '', 'کیپسول', 'اسہال (پتلے دست)'],
    ['Dulcolax', 'Bisacodyl', '', 'گولی', 'قبض'],
    // الرجی، نزلہ، دمہ
    ['Rigix', 'Cetirizine', 'Getz Pharma', 'گولی', 'الرجی، چھینکیں، خارش، نزلہ'],
    ['Allegra', 'Fexofenadine', 'Sanofi', 'گولی', 'الرجی، چھینکیں، خارش'],
    ['Telfast', 'Fexofenadine', 'Sanofi', 'گولی', 'الرجی، چھینکیں، خارش'],
    ['Claritin', 'Loratadine', '', 'گولی', 'الرجی، نزلہ'],
    ['Singulair', 'Montelukast', 'MSD', 'گولی', 'دمہ، الرجی'],
    ['Ventolin', 'Salbutamol', 'GSK', 'انہیلر', 'دمہ، سانس کی تنگی'],
    ['Hydryllin', 'Aminophylline + Diphenhydramine', 'Searle', 'سیرپ', 'کھانسی، سانس کی تنگی'],
    ['Strepsils', 'Amylmetacresol + Dichlorobenzyl Alcohol', 'Reckitt', 'گولی', 'گلے کی خراش، گلا خراب'],
    // وٹامن / سپلیمنٹ
    ['Surbex-Z', 'Vitamin B-Complex + Vitamin C + Zinc', 'Abbott', 'گولی', 'کمزوری، وٹامن کی کمی'],
    ['Neurobion', 'Vitamin B1 + B6 + B12', 'Merck', 'گولی', 'اعصاب کی کمزوری، ہاتھ پاؤں سن ہونا'],
    ['Evion', 'Vitamin E', 'Merck', 'کیپسول', 'وٹامن ای کی کمی، جلد'],
    ['Cac-1000 Plus', 'Calcium + Vitamin C', '', 'گولی', 'کیلشیم کی کمی، ہڈیوں کی کمزوری'],
    ['Folic Acid', 'Folic Acid', '', 'گولی', 'خون کی کمی، حمل میں ضروری'],
    // دل، شوگر، بلڈ پریشر
    ['Glucophage', 'Metformin', 'Merck', 'گولی', 'شوگر (ذیابیطس)'],
    ['Amaryl', 'Glimepiride', 'Sanofi', 'گولی', 'شوگر (ذیابیطس)'],
    ['Daonil', 'Glibenclamide', 'Sanofi', 'گولی', 'شوگر (ذیابیطس)'],
    ['Diamicron', 'Gliclazide', 'Servier', 'گولی', 'شوگر (ذیابیطس)'],
    ['Januvia', 'Sitagliptin', 'MSD', 'گولی', 'شوگر (ذیابیطس)'],
    ['Concor', 'Bisoprolol', 'Merck', 'گولی', 'بلڈ پریشر، دل کی دھڑکن'],
    ['Norvasc', 'Amlodipine', 'Pfizer', 'گولی', 'بلڈ پریشر'],
    ['Cozaar', 'Losartan', 'MSD', 'گولی', 'بلڈ پریشر'],
    ['Lipitor', 'Atorvastatin', 'Pfizer', 'گولی', 'کولیسٹرول'],
    ['Plavix', 'Clopidogrel', 'Sanofi', 'گولی', 'دل اور شریانوں کی حفاظت (خون پتلا)'],
    ['Lasix', 'Furosemide', 'Sanofi', 'گولی', 'پانی کا اخراج، سوجن'],
    ['Aldactone', 'Spironolactone', 'Pfizer', 'گولی', 'سوجن، دل کی کمزوری'],
    // دیگر
    ['Medrol', 'Methylprednisolone', 'Pfizer', 'گولی', 'سوجن اور الرجی (سٹیرائیڈ)'],
    ['Tegretol', 'Carbamazepine', 'Novartis', 'گولی', 'مرگی، اعصابی درد'],
    ['Canesten', 'Clotrimazole', 'Bayer', 'کریم / مرہم', 'فنگس، داد، خارش'],
    ['Fucidin', 'Fusidic Acid', 'LEO', 'کریم / مرہم', 'جلد کا انفیکشن'],
    ['Betnovate', 'Betamethasone', 'GSK', 'کریم / مرہم', 'جلد کی سوزش، خارش'],
    ['Dermovate', 'Clobetasol', 'GSK', 'کریم / مرہم', 'جلد کی شدید سوزش'],
    ['Zovirax', 'Acyclovir', 'GSK', 'گولی', 'ہرپیز، وائرس کا انفیکشن'],
    // فارمولے کے نام (generic) — اگر ڈبے پر صرف فارمولا لکھا ہو
    ['Paracetamol', 'Paracetamol', '', '', 'بخار، سر درد، جسم درد'],
    ['Ibuprofen', 'Ibuprofen', '', '', 'درد، سوجن، بخار'],
    ['Amoxicillin', 'Amoxicillin', '', '', 'بیکٹیریا کے انفیکشن'],
    ['Omeprazole', 'Omeprazole', '', '', 'تیزابیت، معدے کی جلن'],
    ['Cetirizine', 'Cetirizine', '', '', 'الرجی، نزلہ، خارش'],
    ['Metformin', 'Metformin', '', '', 'شوگر (ذیابیطس)'],
    ['Diclofenac', 'Diclofenac', '', '', 'درد اور سوجن'],
    ['Azithromycin', 'Azithromycin', '', '', 'گلے، سینے کے انفیکشن'],
    ['Ciprofloxacin', 'Ciprofloxacin', '', '', 'پیشاب اور پیٹ کے انفیکشن'],
    ['Loratadine', 'Loratadine', '', '', 'الرجی، نزلہ'],
    ['Salbutamol', 'Salbutamol', '', '', 'دمہ، سانس کی تنگی'],
    ['Amlodipine', 'Amlodipine', '', '', 'بلڈ پریشر'],
    ['Atorvastatin', 'Atorvastatin', '', '', 'کولیسٹرول']
  ];

  const lc = s => String(s || '').toLowerCase().replace(/[^a-z0-9]/g, '');
  function lev(a, b, cap) {
    if (Math.abs(a.length - b.length) > cap) return cap + 1;
    const p = Array.from({ length: b.length + 1 }, (_, i) => i);
    for (let i = 1; i <= a.length; i++) {
      let prev = p[0]; p[0] = i; let rowMin = p[0];
      for (let j = 1; j <= b.length; j++) {
        const t = p[j];
        p[j] = Math.min(p[j] + 1, p[j - 1] + 1, prev + (a[i - 1] === b[j - 1] ? 0 : 1));
        prev = t; if (p[j] < rowMin) rowMin = p[j];
      }
      if (rowMin > cap) return cap + 1;
    }
    return p[b.length];
  }

  // اسکین کی لکھائی (text) میں سے ملتی جلتی دوائیاں — برانڈ پہلے، پھر فارمولا
  window.MedDB = {
    all: D.map(r => ({ brand: r[0], generic: r[1], company: r[2], form: r[3], uses: r[4] })),
    find(text) {
      const raw = String(text || '');
      const words = raw.split(/[^A-Za-z0-9\-]+/).map(lc).filter(w => w.length >= 4);
      const flat = lc(raw);
      const out = [];
      for (const e of this.all) {
        const b = lc(e.brand);
        let score = 0;
        if (b.length >= 4) {
          if (words.includes(b)) score = 100;
          else if (flat.includes(b)) score = 90;
          else {
            const cap = b.length >= 9 ? 2 : b.length >= 5 ? 1 : 0;
            if (cap) for (const w of words) { if (lev(w, b, cap) <= cap) { score = 70 - cap * 5; break; } }
          }
        }
        if (score) out.push({ ...e, score });
      }
      const isGen = e => lc(e.brand) === lc(e.generic);
      return out.sort((a, b) => (isGen(a) - isGen(b)) || b.score - a.score).slice(0, 4);
    }
  };
})();
