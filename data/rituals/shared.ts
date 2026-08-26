import { RitualAudio, RitualSource } from '@/types/ritualGuide';

export function pendingAudio(id: string): RitualAudio {
  return {
    remoteUrl: null,
    fileName: `${id}.mp3`,
    licenseStatus: 'pending',
    attributionAr: null,
  };
}

export function sourceVerified(
  referenceText: string,
  opts?: { collection?: string; hadithNumber?: string }
): RitualSource {
  return {
    collection: opts?.collection,
    hadithNumber: opts?.hadithNumber,
    referenceText,
    verificationStatus: 'verified',
  };
}

export function sourceNeedsReview(
  referenceText: string,
  opts?: { collection?: string; hadithNumber?: string }
): RitualSource {
  return {
    collection: opts?.collection,
    hadithNumber: opts?.hadithNumber,
    referenceText,
    verificationStatus: 'needs-review',
  };
}

export const TALBIYAH_AR =
  'لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ، لَبَّيْكَ لَا شَرِيكَ لَكَ لَبَّيْكَ، إِنَّ الْحَمْدَ وَالنِّعْمَةَ لَكَ وَالْمُلْكَ، لَا شَرِيكَ لَكَ.';

export const TRAVEL_DUA_AR =
  'سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ، وَإِنَّا إِلَى رَبِّنَا لَمُنْقَلِبُونَ.\n\nاللَّهُمَّ إِنَّا نَسْأَلُكَ فِي سَفَرِنَا هَذَا الْبِرَّ وَالتَّقْوَى، وَمِنَ الْعَمَلِ مَا تَرْضَى، اللَّهُمَّ هَوِّنْ عَلَيْنَا سَفَرَنَا هَذَا، وَاطْوِ عَنَّا بُعْدَهُ، اللَّهُمَّ أَنْتَ الصَّاحِبُ فِي السَّفَرِ، وَالْخَلِيفَةُ فِي الْأَهْلِ، اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ وَعْثَاءِ السَّفَرِ، وَكَآبَةِ الْمَنْظَرِ، وَسُوءِ الْمُنْقَلَبِ فِي الْمَالِ وَالْأَهْلِ.';

export const SAFA_MARWAH_DHIKR_AR =
  'اللَّهُ أَكْبَرُ، اللَّهُ أَكْبَرُ، اللَّهُ أَكْبَرُ.\n\nلَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ، أَنْجَزَ وَعْدَهُ، وَنَصَرَ عَبْدَهُ، وَهَزَمَ الْأَحْزَابَ وَحْدَهُ.\n\nث perpetr يَدْعُو، وَيَفْعَلُ ذَلِكَ ثَلَاثَ مَرَّاتٍ عَلَى الصَّفَا، وَكَذَلِكَ عَلَى الْمَرْوَةِ.';

export const YAMANI_STONE_DUA_AR =
  'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ.';

export const ENTER_MASJID_DUA_AR =
  'أَعُوذُ بِاللَّهِ الْعَظِيمِ وَبِوَجْهِهِ الْكَرِيمِ وَسُلْطَانِهِ الْقَدِيمِ مِنَ الشَّيْطَانِ الرَّجِيمِ.\nاللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ.';
