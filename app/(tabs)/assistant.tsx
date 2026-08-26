import { useState } from 'react';
import {
  View,
  StyleSheet,
  Pressable,
  ScrollView,
  TextInput,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import * as Clipboard from 'expo-clipboard';

import { AppText } from '@/components/ui/AppText';
import { colors } from '@/theme/colors';
import { radii, spacing, layout } from '@/theme/spacing';
import { fontFamilies } from '@/theme/typography';

// Common Q&A data
interface QAItem {
  id: string;
  category: string;
  questionAr: string;
  answerAr: string;
}

const QA_ITEMS: QAItem[] = [
  // ─── العمرة ───────────────────────────────────────────────
  {
    id: 'u1',
    category: 'العمرة',
    questionAr: 'ما هي خطوات العمرة بالترتيب؟',
    answerAr:
      'العمرة أربعة أعمال بالترتيب: (١) الإحرام من الميقات بنيّة العمرة والتلبية. (٢) الطواف حول الكعبة سبعة أشواط بدءًا من الحجر الأسود. (٣) السعي بين الصفا والمروة سبعة أشواط بدءًا من الصفا. (٤) الحلق أو التقصير، وبه تحلّ من إحرامك وتتم عمرتك.',
  },
  {
    id: 'u2',
    category: 'العمرة',
    questionAr: 'كيف أُحرِم للعمرة وماذا أقول؟',
    answerAr:
      'يُستحب قبل الإحرام: الاغتسال، وتقليم الأظفار، وقص الشارب، وإزالة شعر الإبط والعانة. ثم يلبس الرجل الإزار والرداء، وتبقى المرأة في ثيابها دون نقاب أو قفازين. ثم تنوي الدخول في النسك وتقول: «لَبَّيْكَ اللَّهُمَّ عُمْرَة»، وتُكثر من التلبية حتى تبدأ الطواف.',
  },
  {
    id: 'u3',
    category: 'العمرة',
    questionAr: 'ما هي مواقيت الإحرام؟',
    answerAr:
      'المواقيت خمسة: ذو الحليفة (أبيار علي) لأهل المدينة، والجحفة/رابغ لأهل الشام ومصر والمغرب، وقرن المنازل (السيل الكبير) لأهل نجد، ويلملم (السعدية) لأهل اليمن، وذات عرق لأهل العراق. وهي لأهلها ولمن مرّ عليها ممن أراد الحج أو العمرة. ومن كان دون المواقيت أحرم من مكانه.',
  },
  {
    id: 'u4',
    category: 'العمرة',
    questionAr: 'ما هي محظورات الإحرام؟',
    answerAr:
      'من محظورات الإحرام: إزالة الشعر والأظفار عمدًا، والتطيب بعد الإحرام، وتغطية الرجل رأسه بما يلازمه، ولبس المخيط للرجل، والنكاح وخطبته والجماع، وصيد البر، وقطع شجر الحرم. والمرأة لا تلبس النقاب ولا القفازين، وتسدل الخمار على وجهها عند مرور الرجال الأجانب.',
  },
  {
    id: 'u5',
    category: 'العمرة',
    questionAr: 'كيف أطوف حول الكعبة؟',
    answerAr:
      'الطواف سبعة أشواط، يبدأ وينتهي عند الحجر الأسود والكعبة عن يسارك. للرجل الاضطباع (كشف الكتف الأيمن) والرَّمَل (الإسراع) في الأشواط الثلاثة الأولى. تُكبّر عند محاذاة الحجر الأسود وتستلمه إن تيسّر دون مزاحمة، وإلا أشرت إليه. وتقول بين الركن اليماني والحجر: «رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ». ولا يوجد دعاء مخصوص لكل شوط.',
  },
  {
    id: 'u6',
    category: 'العمرة',
    questionAr: 'كيف أسعى بين الصفا والمروة؟',
    answerAr:
      'السعي سبعة أشواط يبدأ من الصفا وينتهي عند المروة (الذهاب شوط والعودة شوط). عند الصفا تقرأ: «إِنَّ الصَّفَا وَالْمَرْوَةَ مِنْ شَعَائِرِ اللَّهِ»، ثم «أبدأ بما بدأ الله به». تصعد الصفا وتستقبل القبلة وتحمد الله وتكبّر وتدعو. يركض الرجل بين العلمين الأخضرين دون النساء. والحائض يجوز لها السعي لأن المسعى ليس من المسجد.',
  },
  {
    id: 'u7',
    category: 'العمرة',
    questionAr: 'الحلق أم التقصير بعد العمرة؟',
    answerAr:
      'بعد السعي: الرجل يحلق جميع رأسه (وهو أفضل) أو يقصّر من جميع جوانبه. والمرأة تقصّر قدر أنملة (رأس الأصبع) من جميع جوانب شعرها ولا تحلق. وبالحلق أو التقصير تنتهي العمرة وتحلّ من كل ما حُرّم عليك بالإحرام.',
  },
  {
    id: 'u8',
    category: 'العمرة',
    questionAr: 'هل يجوز للحائض أداء العمرة؟',
    answerAr:
      'الحائض والنفساء تُحرم من الميقات وتلبّي، لكن لا تطوف بالبيت حتى تطهر لأن الطواف يُشترط له الطهارة على المشهور. أما السعي فيجوز لها لأن المسعى ليس من المسجد الحرام. فتنتظر الطهر ثم تطوف وتكمل عمرتها.',
  },

  // ─── الحج ─────────────────────────────────────────────────
  {
    id: 'h1',
    category: 'الحج',
    questionAr: 'ما هي أنواع النسك في الحج؟',
    answerAr:
      'أنواع النسك ثلاثة كلها مشروعة: (١) التمتع: عمرة كاملة ثم تحلل ثم إحرام بالحج يوم التروية، وعليه هدي. (٢) القِران: إحرام بالعمرة والحج معًا دون تحلل بينهما، وعليه هدي. (٣) الإفراد: إحرام بالحج وحده، ولا يلزمه هدي التمتع أو القِران.',
  },
  {
    id: 'h2',
    category: 'الحج',
    questionAr: 'ما هي أركان الحج؟',
    answerAr:
      'أركان الحج التي لا يصح بدونها: (١) الإحرام (النية). (٢) الوقوف بعرفة. (٣) طواف الإفاضة. (٤) السعي بين الصفا والمروة. ومن ترك ركنًا لم يتمّ حجه حتى يأتي به.',
  },
  {
    id: 'h3',
    category: 'الحج',
    questionAr: 'لماذا الوقوف بعرفة أعظم أركان الحج؟',
    answerAr:
      'قال النبي ﷺ: «الحج عرفة»، فالوقوف بعرفة يوم التاسع من ذي الحجة هو أعظم أركان الحج، ومن فاته الوقوف في وقته المعتبر فاته الحج. يُستحب فيه الإكثار من الذكر والتهليل والدعاء، وخير الدعاء دعاء يوم عرفة.',
  },
  {
    id: 'h4',
    category: 'الحج',
    questionAr: 'ما هي أعمال يوم النحر (العاشر)؟',
    answerAr:
      'يوم النحر (١٠ ذي الحجة) تجتمع فيه أعمال عظيمة بالترتيب المستحب: (١) رمي جمرة العقبة بسبع حصيات. (٢) ذبح الهدي لمن لزمه. (٣) الحلق أو التقصير. (٤) طواف الإفاضة والسعي. ويصحّ التقديم والتأخير بين هذه الأعمال بسعة جاءت بها السنة.',
  },
  {
    id: 'h5',
    category: 'الحج',
    questionAr: 'كيف أرمي جمرة العقبة؟',
    answerAr:
      'يوم النحر تُرمى جمرة العقبة فقط بسبع حصيات، تُكبّر مع كل حصاة قائلًا «الله أكبر». وتنقطع التلبية عند بدء الرمي. ولا يوجد دعاء مخصوص لكل حصاة سوى التكبير. واحذر رمي الأحذية أو ما يؤذي الناس.',
  },
  {
    id: 'h6',
    category: 'الحج',
    questionAr: 'ما حكم المبيت بمزدلفة؟',
    answerAr:
      'المبيت بمزدلفة ليلة النحر واجب، تصلّي فيها المغرب والعشاء جمعًا، وتذكر الله عند المشعر الحرام، وتجمع حصى الرمي إن احتجت. وللضعفاء وأصحاب الأعذار رخصة الدفع بعد منتصف الليل قبل الفجر.',
  },
  {
    id: 'h7',
    category: 'الحج',
    questionAr: 'كم عدد أيام التشريق؟',
    answerAr:
      'أيام التشريق ثلاثة: ١١ و ١٢ و ١٣ من ذي الحجة، تُقضى بالمبيت في منى ورمي الجمرات الثلاث كل يوم. ومن تعجّل في يومين (بعد رمي ١٢) فلا إثم عليه، ومن تأخر لليوم الثالث فهو أفضل.',
  },

  // ─── الأدعية ──────────────────────────────────────────────
  {
    id: 'd1',
    category: 'الأدعية',
    questionAr: 'ما هي صيغة التلبية؟',
    answerAr:
      'لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ، لَبَّيْكَ لَا شَرِيكَ لَكَ لَبَّيْكَ، إِنَّ الْحَمْدَ وَالنِّعْمَةَ لَكَ وَالْمُلْكَ، لَا شَرِيكَ لَكَ.\n\nيُكثر منها المُحرِم من حين إحرامه حتى يبدأ الطواف (في العمرة) أو حتى رمي جمرة العقبة (في الحج).',
  },
  {
    id: 'd2',
    category: 'الأدعية',
    questionAr: 'ما دعاء دخول المسجد الحرام؟',
    answerAr:
      'أَعُوذُ بِاللَّهِ الْعَظِيمِ وَبِوَجْهِهِ الْكَرِيمِ وَسُلْطَانِهِ الْقَدِيمِ مِنَ الشَّيْطَانِ الرَّجِيمِ.\nاللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ.\n\nويُقدّم رجله اليمنى عند الدخول.',
  },
  {
    id: 'd3',
    category: 'الأدعية',
    questionAr: 'ماذا أقول بين الركن اليماني والحجر الأسود؟',
    answerAr:
      'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ.\n\nوهو من سورة البقرة، يُقال في كل شوط بين الركنين. وليس لبقية أشواط الطواف دعاء مخصوص ثابت.',
  },
  {
    id: 'd4',
    category: 'الأدعية',
    questionAr: 'ما الذكر على الصفا والمروة؟',
    answerAr:
      'يبدأ بقوله تعالى «إِنَّ الصَّفَا وَالْمَرْوَةَ مِنْ شَعَائِرِ اللَّهِ»، ثم يستقبل القبلة ويقول ثلاثًا: «اللَّهُ أَكْبَرُ» ثم «لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ، أَنْجَزَ وَعْدَهُ، وَنَصَرَ عَبْدَهُ، وَهَزَمَ الْأَحْزَابَ وَحْدَهُ»، ويدعو بينها بما شاء.',
  },
  {
    id: 'd5',
    category: 'الأدعية',
    questionAr: 'ما دعاء السفر؟',
    answerAr:
      'سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ، وَإِنَّا إِلَى رَبِّنَا لَمُنْقَلِبُونَ. اللَّهُمَّ إِنَّا نَسْأَلُكَ فِي سَفَرِنَا هَذَا الْبِرَّ وَالتَّقْوَى، وَمِنَ الْعَمَلِ مَا تَرْضَى، اللَّهُمَّ هَوِّنْ عَلَيْنَا سَفَرَنَا هَذَا، وَاطْوِ عَنَّا بُعْدَهُ.',
  },

  // ─── مكة ──────────────────────────────────────────────────
  {
    id: 'm1',
    category: 'مكة',
    questionAr: 'ما هي أبرز معالم المسجد الحرام؟',
    answerAr:
      'أبرز المعالم: الكعبة المشرفة (البيت الحرام وسط المطاف)، والحجر الأسود (الركن الشرقي وبدء الطواف)، والركن اليماني، ومقام إبراهيم، وبئر زمزم، والحِجر (حجر إسماعيل)، والمطاف حول الكعبة، والمسعى بين الصفا والمروة.',
  },
  {
    id: 'm2',
    category: 'مكة',
    questionAr: 'ما هو الحِجر (حجر إسماعيل)؟',
    answerAr:
      'الحِجر هو المنطقة نصف الدائرية المجاورة للكعبة، وهو جزء من الكعبة نفسها. لذلك لا يصح الطواف من داخله، بل يجب الطواف من خارجه ليكون الطواف حول الكعبة كاملة.',
  },
  {
    id: 'm3',
    category: 'مكة',
    questionAr: 'ما الفرق بين الحجر الأسود والركن اليماني؟',
    answerAr:
      'الحجر الأسود في الركن الشرقي للكعبة، وعنده يبدأ الطواف وينتهي، ويُستلم ويُقبَّل إن تيسّر أو يُشار إليه بالتكبير. أما الركن اليماني فهو الركن الذي قبله، يُستلم باليد إن تيسّر دون تقبيل ودون إشارة إن لم يُستطع.',
  },
  {
    id: 'm4',
    category: 'مكة',
    questionAr: 'أين الصفا والمروة؟',
    answerAr:
      'الصفا والمروة جبلان صغيران داخل المسجد الحرام، بينهما المسعى. يبدأ السعي من الصفا وينتهي عند المروة، سبعة أشواط. والمسعى ليس من المسجد فيجوز للحائض السعي فيه.',
  },
  {
    id: 'm5',
    category: 'مكة',
    questionAr: 'ما هو مسجد التنعيم (مسجد عائشة)؟',
    answerAr:
      'مسجد التنعيم (المعروف بمسجد عائشة) موضع إحرام مشهور خارج حدود الحرم شمال مكة، يُحرم منه أهل مكة ومن بها لأداء عمرة جديدة، لأنهم يخرجون إلى الحِلّ ثم يُحرمون.',
  },

  // ─── الزيارة ──────────────────────────────────────────────
  {
    id: 'z1',
    category: 'الزيارة',
    questionAr: 'هل زيارة المدينة من مناسك الحج أو العمرة؟',
    answerAr:
      'لا، زيارة المسجد النبوي بالمدينة سنة مستقلة، وليست من أركان الحج ولا واجباته ولا شروط صحته. فترك الزيارة لا يبطل حجًا ولا عمرة. والغرض المشروع من الرحلة هو زيارة المسجد النبوي والصلاة فيه.',
  },
  {
    id: 'z2',
    category: 'الزيارة',
    questionAr: 'ما فضل الصلاة في المسجد النبوي؟',
    answerAr:
      'قال النبي ﷺ: «صَلَاةٌ فِي مَسْجِدِي هَذَا خَيْرٌ مِنْ أَلْفِ صَلَاةٍ فِيمَا سِوَاهُ إِلَّا الْمَسْجِدَ الْحَرَامَ» (متفق عليه). فتُستحب الصلاة فيه ودخوله بدعاء دخول المسجد وأداء تحية المسجد إن تيسّر.',
  },
  {
    id: 'z3',
    category: 'الزيارة',
    questionAr: 'كيف أُسلّم على النبي ﷺ وصاحبيه؟',
    answerAr:
      'يكفي سلام موجز مهذّب دون صيغة مطوّلة إلزامية: «السلام عليك يا رسول الله»، ثم «السلام عليك يا أبا بكر»، ثم «السلام عليك يا عمر». ثم تدعو الله بما تيسّر. واحذر الغلوّ والتمسّح ورفع الصوت وطلب الحاجات من الأموات — فهذا لا يجوز.',
  },
  {
    id: 'z4',
    category: 'الزيارة',
    questionAr: 'ما هي الروضة الشريفة؟',
    answerAr:
      'قال النبي ﷺ: «مَا بَيْنَ بَيْتِي وَمِنْبَرِي رَوْضَةٌ مِنْ رِيَاضِ الْجَنَّةِ» (متفق عليه). يُستحب الصلاة فيها إن تيسّر دون مزاحمة، والدخول قد يُنظَّم بمواعيد. وليست الروضة واجبة ولا من مناسك الحج والعمرة ولا شرطًا لصحة الزيارة.',
  },
  {
    id: 'z5',
    category: 'الزيارة',
    questionAr: 'ما هي أماكن الزيارة المستحبة في المدينة؟',
    answerAr:
      'من المعالم الثابتة: (١) مسجد قباء — كان النبي ﷺ يأتيه ويصلّي فيه. (٢) البقيع — تُزار للاتّعاظ والدعاء للأموات. (٣) شهداء أُحد وجبل أُحد الذي قال عنه ﷺ: «أُحُدٌ جَبَلٌ يُحِبُّنَا وَنُحِبُّهُ». وتكون الزيارة بسكينة وأدب دون طقوس مخترعة.',
  },
  {
    id: 'z6',
    category: 'الزيارة',
    questionAr: 'ما آداب زيارة البقيع؟',
    answerAr:
      'تدخل بسكينة وتقول: «السَّلَامُ عَلَيْكُمْ أَهْلَ الدِّيَارِ مِنَ الْمُؤْمِنِينَ وَالْمُسْلِمِينَ، وَإِنَّا إِنْ شَاءَ اللَّهُ بِكُمْ لَاحِقُونَ، أَسْأَلُ اللَّهَ لَنَا وَلَكُمُ الْعَافِيَةَ». والدعاء للأموات مشروع، أما دعاؤهم أو سؤالهم الحاجات فمحرّم.',
  },

  // ─── عام ──────────────────────────────────────────────────
  {
    id: 'g1',
    category: 'عام',
    questionAr: 'ما الفرق بين الحج والعمرة؟',
    answerAr:
      'العمرة عبادة مستقلة تشمل الإحرام والطواف والسعي والحلق/التقصير، ويمكن أداؤها في أي وقت من السنة. أما الحج فله وقت محدد (أشهر الحج) ويتضمن مناسك إضافية كالوقوف بعرفة والمبيت بمزدلفة ومنى ورمي الجمار.',
  },
  {
    id: 'g2',
    category: 'عام',
    questionAr: 'هل يجوز أداء الحج أو العمرة عن الغير؟',
    answerAr:
      'نعم، يجوز أداء الحج أو العمرة عن الغير — كالوالدين المتوفَّين أو العاجزين عجزًا دائمًا عن أدائها بأنفسهم — بشرط أن يكون من ينوب قد حجّ أو اعتمر عن نفسه أولًا.',
  },
];

function QACard({
  item,
  onCopy,
}: {
  item: QAItem;
  onCopy: (text: string) => void;
}) {
  const [expanded, setExpanded] = useState(false);

  return (
    <View style={styles.qaCard}>
      <Pressable
        onPress={() => setExpanded(!expanded)}
        style={styles.qaHeader}
        accessibilityRole="button"
        accessibilityState={{ expanded }}>
        <View style={styles.qaIconCircle}>
          <Ionicons
            name={expanded ? 'chevron-up' : 'chevron-down'}
            size={20}
            color={colors.brand.green}
          />
        </View>
        <AppText variant="body" style={styles.qaQuestion}>
          {item.questionAr}
        </AppText>
      </Pressable>

      {expanded && (
        <View style={styles.qaAnswerWrap}>
          <AppText variant="body" style={styles.qaAnswer}>
            {item.answerAr}
          </AppText>
          <Pressable
            onPress={() => onCopy(item.answerAr)}
            hitSlop={8}
            accessibilityRole="button"
            accessibilityLabel="نسخ الإجابة"
            style={styles.copyAnswerBtn}>
            <Ionicons name="copy-outline" size={14} color={colors.brand.green} />
            <AppText variant="caption" color={colors.brand.green}>
              نسخ
            </AppText>
          </Pressable>
        </View>
      )}
    </View>
  );
}

const CATEGORIES = ['الكل', ...Array.from(new Set(QA_ITEMS.map((q) => q.category)))];

export default function AssistantScreen() {
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('الكل');
  const [copiedHint, setCopiedHint] = useState(false);

  const normalizedQuery = query.trim();
  const filtered = QA_ITEMS.filter((item) => {
    const matchesCategory = activeCategory === 'الكل' || item.category === activeCategory;
    const matchesQuery =
      !normalizedQuery ||
      item.questionAr.includes(normalizedQuery) ||
      item.answerAr.includes(normalizedQuery);
    return matchesCategory && matchesQuery;
  });

  // Group filtered items by category, preserving order
  const grouped = filtered.reduce<Record<string, QAItem[]>>((acc, item) => {
    (acc[item.category] ??= []).push(item);
    return acc;
  }, {});

  async function handleCopy(text: string) {
    await Clipboard.setStringAsync(text);
    setCopiedHint(true);
    setTimeout(() => setCopiedHint(false), 1600);
  }

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <View style={styles.headerIdentity}>
          <View style={styles.headerAvatar}>
            <Ionicons name="sparkles" size={22} color={colors.text.inverse} />
          </View>
          <View style={styles.headerText}>
            <AppText variant="display">عرفات</AppText>
            <AppText variant="caption" color={colors.text.secondary}>
              أسئلة وأجوبة عن المناسك والأدعية
            </AppText>
          </View>
        </View>
      </View>

      <View style={styles.searchWrap}>
        <Ionicons name="search" size={18} color={colors.text.muted} />
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="ابحث في الأسئلة…"
          placeholderTextColor={colors.text.muted}
          style={styles.searchInput}
          textAlign="right"
          accessibilityLabel="بحث في الأسئلة"
        />
        {query.length > 0 ? (
          <Pressable onPress={() => setQuery('')} hitSlop={8} accessibilityRole="button" accessibilityLabel="مسح البحث">
            <Ionicons name="close-circle" size={18} color={colors.text.muted} />
          </Pressable>
        ) : null}
      </View>

      <View style={styles.chipsWrap}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipsRow}
          keyboardShouldPersistTaps="handled">
          {CATEGORIES.map((cat) => {
            const active = cat === activeCategory;
            return (
              <Pressable
                key={cat}
                onPress={() => setActiveCategory(cat)}
                accessibilityRole="button"
                accessibilityState={{ selected: active }}
                style={[styles.chip, active && styles.chipActive]}>
                <AppText
                  variant="label"
                  color={active ? colors.text.inverse : colors.brand.green}>
                  {cat}
                </AppText>
              </Pressable>
            );
          })}
        </ScrollView>
      </View>

      <ScrollView
        contentContainerStyle={styles.list}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}>
        {filtered.length > 0 ? (
          Object.entries(grouped).map(([category, items]) => (
            <View key={category} style={styles.section}>
              <AppText variant="label" color={colors.brand.goldDark} style={styles.sectionTitle}>
                {category}
              </AppText>
              {items.map((item) => (
                <QACard key={item.id} item={item} onCopy={handleCopy} />
              ))}
            </View>
          ))
        ) : (
          <View style={styles.emptyWrap}>
            <Ionicons name="help-circle-outline" size={40} color={colors.text.muted} />
            <AppText variant="body" color={colors.text.secondary} style={styles.emptyText}>
              لا توجد نتائج مطابقة لبحثك
            </AppText>
          </View>
        )}
      </ScrollView>

      {copiedHint ? (
        <AppText variant="caption" color={colors.status.success} style={styles.copied}>
          تم نسخ الإجابة
        </AppText>
      ) : null}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background.primary,
  },
  header: {
    paddingHorizontal: layout.screenPadding,
    paddingTop: spacing.md,
    paddingBottom: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border.subtle,
  },
  headerIdentity: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: spacing.sm,
  },
  headerAvatar: {
    width: 44,
    height: 44,
    borderRadius: radii.md,
    backgroundColor: colors.brand.green,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerText: {
    flex: 1,
    gap: 2,
  },
  searchWrap: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: spacing.sm,
    marginHorizontal: layout.screenPadding,
    marginTop: spacing.md,
    paddingHorizontal: spacing.md,
    minHeight: layout.minTouchTarget,
    backgroundColor: colors.background.elevated,
    borderWidth: 1,
    borderColor: colors.border.subtle,
    borderRadius: radii.md,
  },
  searchInput: {
    flex: 1,
    fontFamily: fontFamilies.sans,
    fontSize: 16,
    color: colors.text.primary,
    writingDirection: 'rtl',
    paddingVertical: spacing.sm,
  },
  chipsWrap: {
    marginTop: spacing.sm,
  },
  chipsRow: {
    flexDirection: 'row-reverse',
    gap: spacing.xs,
    paddingHorizontal: layout.screenPadding,
  },
  chip: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radii.pill,
    borderWidth: 1,
    borderColor: colors.brand.green,
    backgroundColor: colors.background.primary,
    minHeight: 38,
    justifyContent: 'center',
  },
  chipActive: {
    backgroundColor: colors.brand.green,
  },
  list: {
    paddingHorizontal: layout.screenPadding,
    paddingVertical: spacing.md,
    paddingBottom: spacing.xl,
  },
  section: {
    marginBottom: spacing.md,
  },
  sectionTitle: {
    textAlign: 'right',
    marginBottom: spacing.sm,
    fontFamily: fontFamilies.sansBold,
    fontSize: 15,
  },
  qaCard: {
    backgroundColor: colors.background.elevated,
    borderWidth: 1,
    borderColor: colors.border.subtle,
    borderRadius: radii.lg,
    marginBottom: spacing.sm,
    overflow: 'hidden',
  },
  qaHeader: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: spacing.sm,
    padding: spacing.md,
    minHeight: layout.minTouchTarget,
  },
  qaIconCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.brand.greenSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  qaQuestion: {
    flex: 1,
    textAlign: 'right',
    fontFamily: fontFamilies.sansSemiBold,
  },
  qaAnswerWrap: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.md,
    gap: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: colors.border.subtle,
    paddingTop: spacing.sm,
  },
  qaAnswer: {
    textAlign: 'right',
    lineHeight: 26,
  },
  copyAnswerBtn: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: 4,
    alignSelf: 'flex-end',
  },
  emptyWrap: {
    alignItems: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.xl,
  },
  emptyText: {
    textAlign: 'center',
  },
  copied: {
    textAlign: 'center',
    paddingVertical: spacing.sm,
  },
});
