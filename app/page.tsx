"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Volume2,
  VolumeX,
  Play,
  Pause,
  ChevronLeft,
  ChevronRight,
  Calculator,
  Sparkles,
  Users,
  HeartHandshake,
  BookOpen,
  Smartphone,
  ShieldCheck,
  Share2,
  CheckCircle2,
  Award,
  RotateCcw,
  Sun,
  Sunrise,
  CloudSun,
  Sunset,
  Moon,
  Languages,
  HelpCircle,
  Trophy,
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { calculateZakat, parseZakatFromText } from "@/lib/zakat";
import { NAMAZ_STEPS, NamazPostureId } from "@/data/namaz-steps";
import {
  ISLAMIC_QUIZ_BANK,
  QUIZ_TOPICS,
  QuizTopicKey,
} from "@/data/islamic-quiz";
import { AudienceMode, speakGuidance, stopGuidance } from "@/lib/voice";
import { NamazPostureFigure } from "@/components/ui/NamazPostureFigure";

export type CurrencyCode = "INR" | "OMR" | "PKR" | "BDT" | "USD" | "EUR";
export type NisabMetal = "gold" | "silver";
export type PrayerKey = "fajr" | "dhuhr" | "asr" | "maghrib" | "isha";
export type DuaMeaningLang = "en" | "ur";
export type SectionTab = "salah" | "duas" | "quiz" | "halal" | "zakat" | "community";

const HALAL_IMAGE_URL = "https://img.icons8.com/fluent/1200/halal-sign.jpg";
const HARAM_IMAGE_URL =
  "https://th.bing.com/th/id/OIP.AXA_CPuZ4VCW7HZu5fTU3wHaHa?r=0&o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3";

interface CurrencyConfig {
  code: CurrencyCode;
  label: string;
  symbol: string;
  goldRatePerGram: number;
  silverRatePerGram: number;
}

const CURRENCY_CONFIGS: Record<CurrencyCode, CurrencyConfig> = {
  INR: { code: "INR", label: "INR", symbol: "₹", goldRatePerGram: 7500, silverRatePerGram: 92 },
  OMR: { code: "OMR", label: "OMR", symbol: "OMR ", goldRatePerGram: 32.5, silverRatePerGram: 0.38 },
  PKR: { code: "PKR", label: "PKR", symbol: "PKR ", goldRatePerGram: 22500, silverRatePerGram: 270 },
  BDT: { code: "BDT", label: "Taka", symbol: "৳", goldRatePerGram: 10500, silverRatePerGram: 130 },
  USD: { code: "USD", label: "USD", symbol: "$", goldRatePerGram: 85, silverRatePerGram: 1.0 },
  EUR: { code: "EUR", label: "EUR", symbol: "€", goldRatePerGram: 78, silverRatePerGram: 0.92 },
};

const GOLD_NISAB_GRAMS = 87.48;
const SILVER_NISAB_GRAMS = 612.36;

interface PrayerGuideMeta {
  key: PrayerKey;
  name: string;
  arabicName: string;
  rakaatNote: string;
  recitationFocus: string;
}

const PRAYER_GUIDES: Record<PrayerKey, PrayerGuideMeta> = {
  fajr: {
    key: "fajr",
    name: "Fajr",
    arabicName: "صَلَاةُ الْفَجْرِ",
    rakaatNote: "2 Rak'ah Fard — Dawn prayer with audible recitation in congregation.",
    recitationFocus: "Focus on calm morning standing (Qiyam), Ruku, Sujood, sitting, and Salaam.",
  },
  dhuhr: {
    key: "dhuhr",
    name: "Dhuhr",
    arabicName: "صَلَاةُ الظُّهْرِ",
    rakaatNote: "4 Rak'ah Fard — Midday prayer with quiet recitation.",
    recitationFocus: "Steady rhythm across each Rak'ah with full stillness (Ta'dil) in Ruku and Sujood.",
  },
  asr: {
    key: "asr",
    name: "Asr",
    arabicName: "صَلَاةُ الْعَصْرِ",
    rakaatNote: "4 Rak'ah Fard — Late afternoon prayer with quiet recitation.",
    recitationFocus: "Calm, focused posture and unhurried stillness during Ruku and Sujood.",
  },
  maghrib: {
    key: "maghrib",
    name: "Maghrib",
    arabicName: "صَلَاةُ الْمَغْرِبِ",
    rakaatNote: "3 Rak'ah Fard — Sunset prayer with audible recitation in the first two Rak'ahs.",
    recitationFocus: "Unrushed postures after sunset with clear focus during Qiyam and Sujood.",
  },
  isha: {
    key: "isha",
    name: "Isha",
    arabicName: "صَلَاةُ الْعِشَاءِ",
    rakaatNote: "4 Rak'ah Fard — Night prayer with audible recitation in the first two Rak'ahs.",
    recitationFocus: "Calm, mindful evening prayer before rest, finishing with Salaam.",
  },
};

interface RabbanaDuaItem {
  number: number;
  ref: string;
  arabic: string;
  transliteration: string;
  meaningEn: string;
  meaningUr: string;
}

const RABBANA_DUAS: RabbanaDuaItem[] = [
  {
    number: 1,
    ref: "2:127",
    arabic: "رَبَّنَا تَقَبَّلۡ مِنَّآۖ إِنَّكَ أَنتَ ٱلسَّمِيعُ ٱلۡعَلِيمُ",
    transliteration: "Rabbana taqabbal minnaa innaka Antas Samee’ul Aleem",
    meaningEn: "Our Lord, accept [this] from us. Indeed You are the Hearing, the Knowing.",
    meaningUr: "اے ہمارے رب! ہم سے قبول فرما، بے شک تو ہی سننے والا، جاننے والا ہے۔",
  },
  {
    number: 2,
    ref: "2:128",
    arabic: "رَبَّنَا وَٱجۡعَلۡنَا مُسۡلِمَيۡنِ لَكَ وَمِن ذُرِّيَّتِنَآ أُمَّةٗ مُّسۡلِمَةٗ لَّكَ وَأَرِنَا مَنَاسِكَنَا وَتُبۡ عَلَيۡنَآۖ إِنَّكَ أَنتَ ٱلتَّوَّابُ ٱلرَّحِيمُ",
    transliteration:
      "Rabbana waj’alnaa muslimaini laka wa min zurriyyatinaaa ummatam muslimatal laka wa arinaa manaasikanaa wa tub ‘alainaa innaka antat Tawwaabur Raheem",
    meaningEn:
      "Our Lord, and make us Muslims [in submission] to You and from our descendants a Muslim nation [in submission] to You. And show us our rites [of worship] and accept our repentance. Indeed, You are the Accepting of Repentance, the Merciful.",
    meaningUr:
      "اے ہمارے رب! ہمیں اپنا فرمانبردار بنا اور ہماری اولاد میں سے بھی ایک امت کو اپنا فرمانبردار بنا، اور ہمیں اپنی عبادت کے طریقے سکھا اور ہماری توبہ قبول فرما، بے شک تو ہی توبہ قبول کرنے والا، بڑا رحم کرنے والا ہے۔",
  },
  {
    number: 3,
    ref: "2:201",
    arabic: "رَبَّنَآ ءَاتِنَا فِي ٱلدُّنۡيَا حَسَنَةٗ وَفِي ٱلۡأٓخِرَةِ حَسَنَةٗ وَقِنَا عَذَابَ ٱلنَّارِ",
    transliteration:
      "Rabbana atina fid dunyaa hasanatanw wa fil aakhirati hasanatanw wa qinaa azaaban Naar",
    meaningEn:
      "Our Lord, give us in this world [that which is] good and in the Hereafter [that which is] good and protect us from the punishment of the Fire.",
    meaningUr:
      "اے ہمارے رب! ہمیں دنیا میں بھی بھلائی دے اور آخرت میں بھی بھلائی دے، اور ہمیں آگ کے عذاب سے بچا۔",
  },
  {
    number: 4,
    ref: "2:250",
    arabic: "رَبَّنَآ أَفۡرِغۡ عَلَيۡنَا صَبۡرٗا وَثَبِّتۡ أَقۡدَامَنَا وَٱنصُرۡنَا عَلَى ٱلۡقَوۡمِ ٱلۡكَٰفِرِينَ",
    transliteration:
      "Rabbana afrigh ‘alainaa sabranw wa sabbit aqdaamanaa wansurnaa ‘alal qawmil kaafireen",
    meaningEn:
      "Our Lord, pour upon us patience and plant firmly our feet and give us victory over the disbelieving people.",
    meaningUr:
      "اے ہمارے رب! ہم پر صبر انڈیل دے، ہمارے قدم جما دے اور کافر قوم کے مقابلے میں ہماری مدد فرما۔",
  },
  {
    number: 5,
    ref: "2:286",
    arabic: "رَبَّنَا لَا تُؤَاخِذۡنَآ إِن نَّسِينَآ أَوۡ أَخۡطَأۡنَاۚ",
    transliteration: "Rabbana laa tu’aakhiznaaa in naseenaaa aw akhtaanaa",
    meaningEn: "Our Lord, do not impose blame upon us if we have forgotten or erred.",
    meaningUr: "اے ہمارے رب! اگر ہم بھول جائیں یا ہم سے خطا ہو جائے تو ہم پر گرفت نہ فرما۔",
  },
  {
    number: 6,
    ref: "2:286",
    arabic: "رَبَّنَا وَلَا تَحۡمِلۡ عَلَيۡنَآ إِصۡرٗا كَمَا حَمَلۡتَهُۥ عَلَى ٱلَّذِينَ مِن قَبۡلِنَاۚ",
    transliteration:
      "Rabbana wa laa tahmil-‘alainaaa isran kamaa hamaltahoo ‘alal-lazeena min qablinaa",
    meaningEn:
      "Our Lord, and lay not upon us a burden like that which You laid upon those before us.",
    meaningUr:
      "اے ہمارے رب! ہم پر ایسا بھاری بوجھ نہ ڈال جیسا تو نے ہم سے پہلے لوگوں پر ڈالا تھا۔",
  },
  {
    number: 7,
    ref: "2:286",
    arabic: "رَبَّنَا وَلَا تُحَمِّلۡنَا مَا لَا طَاقَةَ لَنَا بِهِۦۖ وَٱعۡفُ عَنَّا وَٱغۡفِرۡ لَنَا وَٱرۡحَمۡنَآۚ أَنتَ مَوۡلَىٰنَا فَٱنصُرۡنَا عَلَى ٱلۡقَوۡمِ ٱلۡكَٰفِرِينَ",
    transliteration:
      "Rabbana wa laa tuhammilnaa maa laa taaqata lanaa bih; wa’fu ‘annaa waghfir lanaa warhamnaa; Anta mawlaanaa fansurnaa ‘alal qawmil kaafireen",
    meaningEn:
      "Our Lord, and burden us not with that which we have no ability to bear. And pardon us; and forgive us; and have mercy upon us. You are our protector, so give us victory over the disbelieving people.",
    meaningUr:
      "اے ہمارے رب! ہم پر وہ بوجھ نہ ڈال جس کی ہمیں طاقت نہیں، اور ہمیں معاف کر دے، ہمیں بخش دے اور ہم پر رحم فرما۔ تو ہی ہمارا کارساز ہے، پس کافروں کے خلاف ہماری مدد فرما۔",
  },
  {
    number: 8,
    ref: "3:8",
    arabic: "رَبَّنَا لَا تُزِغۡ قُلُوبَنَا بَعۡدَ إِذۡ هَدَيۡتَنَا وَهَبۡ لَنَا مِن لَّدُنكَ رَحۡمَةًۚ إِنَّكَ أَنتَ ٱلۡوَهَّابُ",
    transliteration:
      "Rabbana laa tuzigh quloobanaa ba’da iz hadaitanaa wa hab lanaa mil ladunka rahmah; innaka antal Wahhaab",
    meaningEn:
      "Our Lord, let not our hearts deviate after You have guided us and grant us from Yourself mercy. Indeed, You are the Bestower.",
    meaningUr:
      "اے ہمارے رب! ہمیں ہدایت دینے کے بعد ہمارے دلوں کو ٹیڑھا نہ کر اور ہمیں اپنے پاس سے رحمت عطا فرما، بے شک تو ہی بہت عطا کرنے والا ہے۔",
  },
  {
    number: 9,
    ref: "3:9",
    arabic: "رَبَّنَآ إِنَّكَ جَامِعُ ٱلنَّاسِ لِيَوْمٍ لَّا رَيْبَ فِيهِ ۚ إِنَّ ٱللَّهَ لَا يُخْلِفُ ٱلْمِيعَادَ",
    transliteration:
      "Rabbanaaa innaka jaami ‘un-naasil Yawmil laa raibafeeh; innal laaha laa yukhliful mee’aad",
    meaningEn:
      "Our Lord, surely You will gather the people for a Day about which there is no doubt. Indeed, Allah does not fail in His promise.",
    meaningUr:
      "اے ہمارے رب! بے شک تو لوگوں کو اس دن ضرور جمع کرنے والا ہے جس کے آنے میں کوئی شک نہیں، بے شک اللہ وعدہ خلافی نہیں کرتا۔",
  },
  {
    number: 10,
    ref: "3:16",
    arabic: "رَبَّنَآ إِنَّنَآ ءَامَنَّا فَٱغْفِرْ لَنَا ذُنُوبَنَا وَقِنَا عَذَابَ ٱلنَّارِ",
    transliteration:
      "Rabbanaaa innanaaa aamannaa faghfir lanaa zunoobanaa wa qinaa ‘azaaban Naar",
    meaningEn:
      "Our Lord, indeed we have believed, so forgive us our sins and protect us from the punishment of the Fire.",
    meaningUr:
      "اے ہمارے رب! بے شک ہم ایمان لے آئے، پس ہمارے گناہ معاف فرما اور ہمیں آگ کے عذاب سے بچا۔",
  },
  {
    number: 11,
    ref: "3:53",
    arabic: "رَبَّنَآ ءَامَنَّا بِمَآ أَنزَلۡتَ وَٱتَّبَعۡنَا ٱلرَّسُولَ فَٱكۡتُبۡنَا مَعَ ٱلشَّـٰهِدِينَ",
    transliteration:
      "Rabbanaaa aamannaa bimaaa anzalta wattaba’nar Rasoola faktubnaa ma’ash shaahideen",
    meaningEn:
      "Our Lord, we have believed in what You revealed and have followed the messenger, so register us among the witnesses.",
    meaningUr:
      "اے ہمارے رب! جو کچھ تو نے نازل فرمایا ہم اس پر ایمان لے آئے اور ہم نے رسول کی پیروی کی، پس ہمیں گواہی دینے والوں میں لکھ لے۔",
  },
  {
    number: 12,
    ref: "3:147",
    arabic: "رَبَّنَا ٱغْفِرْ لَنَا ذُنُوبَنَا وَإِسْرَافَنَا فِىٓ أَمْرِنَا وَثَبِّتْ أَقْدَامَنَا وَٱنصُرْنَا عَلَى ٱلْقَوۡمِ ٱلْكَٰفِرِينَ",
    transliteration:
      "Rabbanagh fir lanaa zunoobanaa wa israafanaa feee amrinaa wa sabbit aqdaamanaa wansurnaa ‘alal qawmil kaafireen",
    meaningEn:
      "Our Lord, forgive us our sins and the excess [committed] in our affairs and plant firmly our feet and give us victory over the disbelieving people.",
    meaningUr:
      "اے ہمارے رب! ہمارے گناہ اور اپنے کاموں میں ہماری زیادتی معاف فرما، ہمارے قدم جما دے اور کافر قوم کے مقابلے میں ہماری مدد فرما۔",
  },
  {
    number: 13,
    ref: "3:191",
    arabic: "رَبَّنَا مَا خَلَقْتَ هَٰذَا بَٰطِلًا سُبْحَٰنَكَ فَقِنَا عَذَابَ ٱلنَّارِ",
    transliteration:
      "Rabbanaa maa khalaqta haaza baatilan Subhaanaka faqinaa ‘azaaban Naar",
    meaningEn:
      "Our Lord, You did not create this aimlessly; exalted are You; then protect us from the punishment of the Fire.",
    meaningUr:
      "اے ہمارے رب! تو نے یہ بے مقصد پیدا نہیں کیا، تو پاک ہے، پس ہمیں آگ کے عذاب سے بچا۔",
  },
  {
    number: 14,
    ref: "3:192",
    arabic: "رَبَّنَآ إِنَّكَ مَن تُدْخِلِ ٱلنَّارَ فَقَدْ أَخْزَيْتَهُۥ ۖ وَمَا لِلظَّٰلِمِينَ مِنْ أَنصَارٍ",
    transliteration:
      "Rabbanaaa innaka man tudkhilin Naara faqad akhzai tahoo wa maa lizzaalimeena min ansaar",
    meaningEn:
      "Our Lord, indeed whoever You admit to the Fire — You have disgraced him, and for the wrongdoers there are no helpers.",
    meaningUr:
      "اے ہمارے رب! بے شک جسے تو نے آگ میں داخل کیا تو اسے یقیناً رسوا کر دیا، اور ظالموں کا کوئی مددگار نہیں۔",
  },
  {
    number: 15,
    ref: "3:193",
    arabic: "رَّبَّنَآ إِنَّنَا سَمِعۡنَا مُنَادِيٗا يُنَادِي لِلۡإِيمَٰنِ أَنۡ ءَامِنُواْ بِرَبِّكُمۡ فَـَٔامَنَّاۚ",
    transliteration:
      "Rabbanaaa innanaa sami’naa munaadiyai yunaadee lil eemaani an aaminoo bi Rabbikum fa aamannaa",
    meaningEn:
      "Our Lord, indeed we have heard a caller, calling to faith, [saying], 'Believe in your Lord,' and we have believed.",
    meaningUr:
      "اے ہمارے رب! بے شک ہم نے ایک پکارنے والے کو سنا جو ایمان کی طرف بلاتا تھا کہ اپنے رب پر ایمان لاؤ، تو ہم ایمان لے آئے۔",
  },
  {
    number: 16,
    ref: "3:193",
    arabic: "رَبَّنَا فَٱغۡفِرۡ لَنَا ذُنُوبَنَا وَكَفِّرۡ عَنَّا سَيِّـَٔاتِنَا وَتَوَفَّنَا مَعَ ٱلۡأَبۡرَارِ",
    transliteration:
      "Rabbanaa faghfir lanaa zunoobanaa wa kaffir ‘annaa saiyi aatina wa tawaffanaa ma’al abraar",
    meaningEn:
      "Our Lord, so forgive us our sins and remove from us our misdeeds and cause us to die among the righteous.",
    meaningUr:
      "اے ہمارے رب! پس ہمارے گناہ بخش دے، ہماری برائیاں ہم سے دور کر دے اور ہمیں نیک لوگوں کے ساتھ موت دے۔",
  },
  {
    number: 17,
    ref: "3:194",
    arabic: "رَبَّنَا وَءَاتِنَا مَا وَعَدتَّنَا عَلَىٰ رُسُلِكَ وَلَا تُخْزِنَا يَوْمَ ٱلْقِيَٰمَةِ ۗ إِنَّكَ لَا تُخْلِفُ ٱلْمِيعَادَ",
    transliteration:
      "Rabbanaa wa aatinaa maa wa’attanaa ‘alaa Rusulika wa laa tukhzinaa Yawmal Qiyaamah; innaka laa tukhliful mee’aad",
    meaningEn:
      "Our Lord, and grant us what You promised us through Your messengers and do not disgrace us on the Day of Resurrection. Indeed, You do not fail in [Your] promise.",
    meaningUr:
      "اے ہمارے رب! اور جو تو نے اپنے رسولوں کے ذریعے ہم سے وعدہ فرمایا ہے وہ ہمیں عطا فرما، اور قیامت کے دن ہمیں رسوا نہ کر، بے شک تو وعدے کے خلاف نہیں کرتا۔",
  },
  {
    number: 18,
    ref: "5:83",
    arabic: "رَبَّنَآ ءَامَنَّا فَٱكْتُبْنَا مَعَ ٱلشَّٰهِدِينَ",
    transliteration: "Rabbanaaa aamannaa faktubnaa ma’ash shaahideen",
    meaningEn: "Our Lord, we have believed, so register us among the witnesses.",
    meaningUr: "اے ہمارے رب! ہم ایمان لے آئے، پس ہمیں گواہی دینے والوں میں لکھ لے۔",
  },
  {
    number: 19,
    ref: "5:114",
    arabic: "رَبَّنَآ أَنزِلْ عَلَيْنَا مَآئِدَةً مِّنَ ٱلسَّمَآءِ تَكُونُ لَنَا عِيدًا لِّأَوَّلِنَا وَءَاخِرِنَا وَءَايَةً مِّنكَ ۖ وَٱرْزُقْنَا وَأَنتَ خَيْرُ ٱلرَّٰزِقِينَ",
    transliteration:
      "Rabbanaaa anzil ‘alainaa maaa’idatam minas samaaa’i takoonu lanaa ‘eedal li awwalinaa wa aakhirinaa wa Aayatam minka warzuqnaa wa Anta khairur raaziqeen",
    meaningEn:
      "Our Lord, send down to us a table [spread with food] from the heaven to be for us a festival for the first of us and the last of us and a sign from You. And provide for us, and You are the best of providers.",
    meaningUr:
      "اے ہمارے رب! ہم پر آسمان سے دسترخوان نازل فرما جو ہمارے اگلوں اور پچھلوں کے لیے عید اور تیری طرف سے نشانی ہو، اور ہمیں رزق دے اور تو سب سے بہتر رزق دینے والا ہے۔",
  },
  {
    number: 20,
    ref: "7:23",
    arabic: "رَبَّنَا ظَلَمْنَآ أَنفُسَنَا وَإِن لَّمْ تَغْفِرْ لَنَا وَتَرْحَمْنَا لَنَكُونَنَّ مِنَ ٱلْخَٰسِرِينَ",
    transliteration:
      "Rabbanaa zalamnaaa anfusanaa wa illam taghfir lanaa wa tarhamnaa lanakoonanna minal khaasireen",
    meaningEn:
      "Our Lord, we have wronged ourselves, and if You do not forgive us and have mercy upon us, we will surely be among the losers.",
    meaningUr:
      "اے ہمارے رب! ہم نے اپنی جانوں پر ظلم کیا، اور اگر تو نے ہمیں معاف نہ کیا اور ہم پر رحم نہ فرمایا تو ہم ضرور نقصان اٹھانے والوں میں ہو جائیں گے۔",
  },
  {
    number: 21,
    ref: "7:47",
    arabic: "رَبَّنَا لَا تَجۡعَلۡنَا مَعَ ٱلۡقَوۡمِ ٱلظَّـٰلِمِينَ",
    transliteration: "Rabbanaa laa taj’alnaa ma’al qawmiz zaalimeen",
    meaningEn: "Our Lord, do not place us with the wrongdoing people.",
    meaningUr: "اے ہمارے رب! ہمیں ظالم لوگوں کے ساتھ شامل نہ کر۔",
  },
  {
    number: 22,
    ref: "7:89",
    arabic: "رَبَّنَا ٱفۡتَحۡ بَيۡنَنَا وَبَيۡنَ قَوۡمِنَا بِٱلۡحَقِّ وَأَنتَ خَيۡرُ ٱلۡفَٰتِحِينَ",
    transliteration:
      "Rabbanaf-tah bainana wa baina qawmina bil haqqi wa anta Khairul Fatiheen",
    meaningEn:
      "Our Lord, decide between us and our people in truth, and You are the best of those who give decision.",
    meaningUr:
      "اے ہمارے رب! ہمارے اور ہماری قوم کے درمیان حق کے ساتھ فیصلہ فرما دے اور تو سب سے بہتر فیصلہ کرنے والا ہے۔",
  },
  {
    number: 23,
    ref: "7:126",
    arabic: "رَبَّنَآ أَفْرِغْ عَلَيْنَا صَبْرًا وَتَوَفَّنَا مُسْلِمِينَ",
    transliteration: "Rabbanaaa afrigh ‘alainaa sabranw wa tawaffanaa muslimeen",
    meaningEn: "Our Lord, pour upon us patience and let us die as Muslims.",
    meaningUr: "اے ہمارے رب! ہم پر صبر انڈیل دے اور ہمیں فرمانبرداری کی حالت میں موت دے۔",
  },
  {
    number: 24,
    ref: "10:85-86",
    arabic: "رَبَّنَا لَا تَجۡعَلۡنَا فِتۡنَةٗ لِّلۡقَوۡمِ ٱلظَّـٰلِمِينَ ۚ وَنَجِّنَا بِرَحۡمَتِكَ مِنَ ٱلۡقَوۡمِ ٱلۡكَٰفِرِينَ",
    transliteration:
      "Rabbana la taj’alna fitnatal lil-qawmidh-Dhalimeen wa najjina bi-Rahmatika minal qawmil kafireen",
    meaningEn:
      "Our Lord, make us not [objects of] trial for the wrongdoing people. And save us by Your mercy from the disbelieving people.",
    meaningUr:
      "اے ہمارے رب! ہمیں ظالم قوم کے لیے آزمائش نہ بنا اور اپنی رحمت سے ہمیں کافر قوم سے نجات دے۔",
  },
  {
    number: 25,
    ref: "14:38",
    arabic: "رَبَّنَآ إِنَّكَ تَعْلَمُ مَا نُخْفِى وَمَا نُعْلِنُ ۗ وَمَا يَخْفَىٰ عَلَى ٱللَّهِ مِن شَىْءٍۢ فِى ٱلْأَرْضِ وَلَا فِى ٱلسَّمَآءِ",
    transliteration:
      "Rabbanaaa innaka ta’lamu maa nukhfee wa maa nu’lin; wa maa yakhfaa ‘alal laahi min shai’in fil ardi wa laa fis samaaa",
    meaningEn:
      "Our Lord, indeed You know what we conceal and what we declare, and nothing is hidden from Allah on the earth or in the heaven.",
    meaningUr:
      "اے ہمارے رب! بے شک تو جانتا ہے جو ہم چھپاتے ہیں اور جو ہم ظاہر کرتے ہیں، اور زمین و آسمان میں کوئی چیز اللہ سے مخفی نہیں۔",
  },
  {
    number: 26,
    ref: "14:40",
    arabic: "رَبِّ اجْعَلْنِي مُقِيمَ الصَّلَاةِ وَمِنْ ذُرِّيَّتِي ۚ رَبَّنَا وَتَقَبَّلْ دُعَآءِ",
    transliteration:
      "Rabbij ‘alnee muqeemas Salaati wa min zurriyyatee Rabbanaa wa taqabbal du’aaa",
    meaningEn:
      "My Lord, make me an establisher of prayer, and [many] from my descendants. Our Lord, and accept my supplication.",
    meaningUr:
      "اے میرے رب! مجھے نماز قائم کرنے والا بنا اور میری اولاد میں سے بھی، اے ہمارے رب! اور میری دعا قبول فرما۔",
  },
  {
    number: 27,
    ref: "14:41",
    arabic: "رَبَّنَا ٱغۡفِرۡ لِي وَلِوَٰلِدَيَّ وَلِلۡمُؤۡمِنِينَ يَوۡمَ يَقُومُ ٱلۡحِسَابُ",
    transliteration:
      "Rabbanagh fir lee wa liwaalidaiya wa lilmu’mineena Yawma yaqoomul hisaab",
    meaningEn:
      "Our Lord, forgive me and my parents and the believers the Day the account is established.",
    meaningUr:
      "اے ہمارے رب! مجھے، میرے والدین کو اور تمام مومنوں کو بخش دے جس دن حساب قائم ہوگا۔",
  },
  {
    number: 28,
    ref: "18:10",
    arabic: "رَبَّنَآ ءَتِنَا مِنْ لَدُنْكَ رَحْمَةً وَهَيِّئْ لَنَا مِنْ أَمْرِنَا رَشَدًا",
    transliteration:
      "Rabbanaaa aatinaa mil ladunka rahmatanw wa haiyi’ lanaa min amrinaa rashadaa",
    meaningEn:
      "Our Lord, grant us from Yourself mercy and prepare for us from our affair right guidance.",
    meaningUr:
      "اے ہمارے رب! ہمیں اپنے پاس سے رحمت عطا فرما اور ہمارے کام میں ہمارے لیے رشد و ہدایت کا سامان کر دے۔",
  },
  {
    number: 29,
    ref: "20:45",
    arabic: "رَبَّنَآ إِنَّنَا نَخَافُ أَن يَفْرُطَ عَلَيْنَآ أَوْ أَن يَطْغَىٰ",
    transliteration: "Rabbanaaa innanaa nakhaafu ai yafruta ‘alainaaa aw ai yatghaa",
    meaningEn:
      "Our Lord, indeed we are afraid that he will hasten [punishment] against us or that he will transgress.",
    meaningUr:
      "اے ہمارے رب! بے شک ہم ڈرتے ہیں کہ وہ ہم پر زیادتی میں جلدی کرے یا سرکشی کرے۔",
  },
  {
    number: 30,
    ref: "23:109",
    arabic: "رَبَّنَآ ءَامَنَّا فَٱغۡفِرۡ لَنَا وَٱرۡحَمۡنَا وَأَنتَ خَيۡرُ ٱلرَّـٰحِمِينَ",
    transliteration:
      "Rabbanaaa aamannaa faghfir lanaa warhamnaa wa Anta khairur raahimeen",
    meaningEn:
      "Our Lord, we have believed, so forgive us and have mercy upon us, and You are the best of the merciful.",
    meaningUr:
      "اے ہمارے رب! ہم ایمان لے آئے، پس ہمیں معاف فرما اور ہم پر رحم کر، اور تو سب رحم کرنے والوں سے بہتر ہے۔",
  },
  {
    number: 31,
    ref: "25:65-66",
    arabic: "رَبَّنَا اصْرِفْ عَنَّا عَذَابَ جَهَنَّمَ ۖ إِنَّ عَذَابَهَا كَانَ غَرَامًا ۖ إِنَّهَا سَآءَتْ مُسْتَقَرًّا وَمُقَامًا",
    transliteration:
      "Rabbanas rif ‘annnaa ‘azaaba Jahannama inn ‘azaabahaa kaana gharaamaa; Innahaa saaa’at mustaqarranw wa muqaamaa",
    meaningEn:
      "Our Lord, avert from us the punishment of Hell. Indeed, its punishment is ever adhering; indeed, it is evil as a settlement and residence.",
    meaningUr:
      "اے ہمارے رب! ہم سے جہنم کا عذاب ہٹا دے، بے شک اس کا عذاب چمٹ جانے والا ہے، بے شک وہ ٹھہرنے اور رہنے کی بری جگہ ہے۔",
  },
  {
    number: 32,
    ref: "25:74",
    arabic: "رَبَّنَا هَبۡ لَنَا مِنۡ أَزۡوَٰجِنَا وَذُرِّيَّـٰتِنَا قُرَّةَ أَعۡيُنٖ وَٱجۡعَلۡنَا لِلۡمُتَّقِينَ إِمَامًا",
    transliteration:
      "Rabbanaa hab lanaa min azwaajinaa wa zurriyaatinaa qurrata a’yuninw waj ‘alnaa lilmuttaqeena Imaamaa",
    meaningEn:
      "Our Lord, grant us from among our wives and offspring comfort to our eyes and make us an example for the righteous.",
    meaningUr:
      "اے ہمارے رب! ہمیں اپنی بیویوں اور اولاد سے آنکھوں کی ٹھنڈک عطا فرما اور ہمیں پرہیزگاروں کا امام بنا دے۔",
  },
  {
    number: 33,
    ref: "35:34",
    arabic: "رَبَّنَا لَغَفُورٌ شَكُورٌ",
    transliteration: "Rabbana la Ghafurun shakur",
    meaningEn: "Our Lord is Forgiving and Appreciative.",
    meaningUr: "بے شک ہمارا رب بڑا بخشنے والا، بڑا قدر کرنے والا ہے۔",
  },
  {
    number: 34,
    ref: "40:7",
    arabic: "رَبَّنَا وَسِعۡتَ كُلَّ شَيۡءٖ رَّحۡمَةٗ وَعِلۡمٗا فَٱغۡفِرۡ لِلَّذِينَ تَابُواْ وَٱتَّبَعُواْ سَبِيلَكَ وَقِهِمۡ عَذَابَ ٱلۡجَحِيمِ",
    transliteration:
      "Rabbanaa wasi’ta kulla shai’ir rahmatanw wa ‘ilman faghfir lillazeena taaboo wattaba’oo sabeelaka wa qihim ‘azaabal Jaheem",
    meaningEn:
      "Our Lord, You have encompassed all things in mercy and knowledge, so forgive those who have repented and followed Your way and protect them from the punishment of Hellfire.",
    meaningUr:
      "اے ہمارے رب! تو نے ہر چیز کو رحمت اور علم سے گھیر رکھا ہے، پس جن لوگوں نے توبہ کی اور تیرے راستے کی پیروی کی انہیں بخش دے اور انہیں بھڑکتی آگ کے عذاب سے بچا لے۔",
  },
  {
    number: 35,
    ref: "40:8-9",
    arabic: "رَبَّنَا وَأَدۡخِلۡهُمۡ جَنَّـٰتِ عَدۡنٍ ٱلَّتِي وَعَدتَّهُمۡ وَمَن صَلَحَ مِنۡ ءَابَآئِهِمۡ وَأَزۡوَٰجِهِمۡ وَذُرِّيَّـٰتِهِمۡۚ إِنَّكَ أَنتَ ٱلۡعَزِيزُ ٱلۡحَكِيمُ ۚ وَقِهِمُ ٱلسَّيِّـَٔاتِ",
    transliteration:
      "Rabbana wa adhkhilhum Jannati ‘adninil-lati wa’attahum wa man salaha min aba’ihim wa azwajihim wa dhuriyyatihim innaka antal ‘Azizul-Hakim, waqihimus saiyi’at",
    meaningEn:
      "Our Lord, and admit them to gardens of perpetual residence which You have promised them and whoever was righteous among their forefathers, their spouses and their offspring. Indeed, You are the Exalted in Might, the Wise, and protect them from evil deeds.",
    meaningUr:
      "اے ہمارے رب! اور انہیں ہمیشہ رہنے والے باغوں میں داخل فرما جن کا تو نے ان سے وعدہ کیا ہے، اور ان کے باپ دادا، بیویوں اور اولاد میں سے جو نیک ہوں، بے شک تو ہی زبردست، حکمت والا ہے، اور انہیں برائیوں سے بچا لے۔",
  },
  {
    number: 36,
    ref: "59:10",
    arabic: "رَبَّنَا اغْفِرْ لَنَا وَلِإِخْوَانِنَا الَّذِينَ سَبَقُونَا بِالْإِيمَانِ وَلَا تَجْعَلْ فِي قُلُوبِنَا غِلًّا لِّلَّذِينَ اٰمَنُوا",
    transliteration:
      "Rabbanagh fir lanaa wa li ikhwaani nal lazeena sabqoonaa bil eemaani wa laa taj’al fee quloobinaa ghillalil lazeena aamanoo",
    meaningEn:
      "Our Lord, forgive us and our brothers who preceded us in faith and put not in our hearts [any] resentment toward those who have believed.",
    meaningUr:
      "اے ہمارے رب! ہمیں اور ہمارے ان بھائیوں کو بخش دے جو ہم سے پہلے ایمان لائے، اور ایمان لانے والوں کے لیے ہمارے دلوں میں کوئی کینہ نہ رکھ۔",
  },
  {
    number: 37,
    ref: "59:10",
    arabic: "رَبَّنَآ إِنَّكَ رَءُوفٞ رَّحِيمٌ",
    transliteration: "Rabbannaaa innaka Ra’oofur Raheem",
    meaningEn: "Our Lord, indeed You are Kind and Merciful.",
    meaningUr: "اے ہمارے رب! بے شک تو نہایت شفیق، نہایت رحم فرمانے والا ہے۔",
  },
  {
    number: 38,
    ref: "60:4",
    arabic: "رَّبَّنَا عَلَيۡكَ تَوَكَّلۡنَا وَإِلَيۡكَ أَنَبۡنَا وَإِلَيۡكَ ٱلۡمَصِيرُ",
    transliteration: "Rabbanaa ‘alaika tawakkalnaa wa ilaika anabnaa wa ilaikal maseer",
    meaningEn:
      "Our Lord, upon You we have relied, and to You we have returned, and to You is the destination.",
    meaningUr:
      "اے ہمارے رب! ہم نے تجھی پر بھروسہ کیا، تیری ہی طرف رجوع کیا اور تیری ہی طرف لوٹ کر جانا ہے۔",
  },
  {
    number: 39,
    ref: "60:5",
    arabic: "رَبَّنَا لَا تَجۡعَلۡنَا فِتۡنَةٗ لِّلۡقَوۡمِ ٱلظَّـٰلِمِينَ ۚ وَٱغۡفِرۡ لَنَا رَبَّنَآۖ إِنَّكَ أَنتَ ٱلۡعَزِيزُ ٱلۡحَكِيمُ",
    transliteration:
      "Rabbana laa taj’alna fitnatal lillazeena kafaroo waghfir lanaa rabbanaaa innaka antal azeezul hakeem",
    meaningEn:
      "Our Lord, make us not [objects of] trial for the disbelievers and forgive us, our Lord. Indeed, You are the Exalted in Might, the Wise.",
    meaningUr:
      "اے ہمارے رب! ہمیں کافروں کے لیے فتنہ نہ بنا اور اے ہمارے رب! ہمیں معاف فرما، بے شک تو ہی زبردست، حکمت والا ہے۔",
  },
  {
    number: 40,
    ref: "66:8",
    arabic: "رَبَّنَآ أَتۡمِمۡ لَنَا نُورَنَا وَٱغۡفِرۡ لَنَآۖ إِنَّكَ عَلَىٰ كُلِّ شَيۡءٖ قَدِيرٞ",
    transliteration:
      "Rabbanaaa atmim lanaa nooranaa waghfir lana innaka ‘alaa kulli shai’in qadeer",
    meaningEn:
      "Our Lord, perfect for us our light and forgive us. Indeed, You are over all things competent.",
    meaningUr:
      "اے ہمارے رب! ہمارے لیے ہمارا نور مکمل فرما دے اور ہمیں بخش دے، بے شک تو ہر چیز پر پوری قدرت رکھتا ہے۔",
  },
];

interface HalalHaramItem {
  id: string;
  status: "halal" | "haram";
  title: string;
  kidNote: string;
  reason: string;
}

const HALAL_HARAM_ITEMS: HalalHaramItem[] = [
  {
    id: "honesty",
    status: "halal",
    title: "Telling the Truth & Sharing",
    kidNote: "Helping a friend and speaking honestly.",
    reason: "Truthfulness, kindness, and generosity are encouraged in Islam.",
  },
  {
    id: "halal-food",
    status: "halal",
    title: "Fresh Fruits, Grains & Halal Food",
    kidNote: "Eating clean, permissible food and saying Bismillah.",
    reason: "Clean, lawful nourishment is Halal when prepared properly.",
  },
  {
    id: "respect-parents",
    status: "halal",
    title: "Respecting Parents & Elders",
    kidNote: "Listening politely and helping at home.",
    reason: "Honoring parents and elders is a core Islamic duty.",
  },
  {
    id: "lying",
    status: "haram",
    title: "Lying or Cheating",
    kidNote: "Making up stories to trick someone or cheating in games.",
    reason: "Dishonesty and deception harm trust and are forbidden (Haram).",
  },
  {
    id: "stealing",
    status: "haram",
    title: "Taking Things Without Permission",
    kidNote: "Taking another kid's toy or snack without asking.",
    reason: "Taking what belongs to others without permission is Haram.",
  },
  {
    id: "hurting-others",
    status: "haram",
    title: "Name-Calling, Bullying & Harm",
    kidNote: "Hitting, teasing, or hurting animals or classmates.",
    reason: "Hurting people or living creatures is prohibited in Islam.",
  },
];

interface CommunityInitiative {
  id: string;
  title: string;
  category: string;
  summary: string;
  impact: string;
  imageUrl: string;
}

const COMMUNITY_INITIATIVES: CommunityInitiative[] = [
  {
    id: "relief",
    title: "Community Relief & Rehabilitation Drives",
    category: "Social Welfare",
    summary:
      "Emergency food kits, shelter support, clean water projects, and rehabilitation outreach for families in need.",
    impact: "Direct relief & family support",
    imageUrl:
      "https://jihkarnataka.org/en/wp-content/uploads/2024/10/WhatsApp-Image-2024-10-23-at-6.08.02-AM.jpeg",
  },
  {
    id: "education",
    title: "Youth, Student & Tarbiyah Circles",
    category: "Education & Youth",
    summary:
      "Student scholarships, study mentorship, Quran & moral learning circles, and youth leadership programs.",
    impact: "Learning & character growth",
    imageUrl:
      "https://tse1.mm.bing.net/th/id/OIP.eVkfs0YQw1RlkagL9Bed2wHaFj?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
  },
  {
    id: "health",
    title: "Medical & Health Awareness Camps",
    category: "Public Health",
    summary:
      "Community health checkups, blood donation drives, and preventive wellness support for families and elders.",
    impact: "Accessible care & wellness",
    imageUrl:
      "https://indiatomorrow.net/wp-content/uploads/2026/05/WhatsApp-Image-2026-05-06-at-13.31.38-1068x713.jpeg",
  },
];

const NAV_SECTIONS: { id: SectionTab; label: string }[] = [
  { id: "salah", label: "Salah" },
  { id: "duas", label: "Rabbana Duas" },
  { id: "quiz", label: "Quiz" },
  { id: "halal", label: "Halal & Haram" },
  { id: "zakat", label: "Zakat" },
  { id: "community", label: "Community" },
];

function GreenDivider() {
  return <div className="my-3.5 h-[2px] w-full rounded-full bg-emerald-400/70" />;
}

function GreenGoldLogo() {
  return (
    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-amber-400/70 bg-gradient-to-br from-emerald-800 via-emerald-700 to-emerald-950 shadow-sm transition hover:brightness-90 sm:h-12 sm:w-12">
      <svg viewBox="0 0 48 48" className="h-7 w-7 sm:h-8 sm:w-8" fill="none" aria-hidden="true">
        <path
          d="M24 5L38 11V23C38 32.5 31.9 39.8 24 43C16.1 39.8 10 32.5 10 23V11L24 5Z"
          stroke="#FBBF24"
          strokeWidth="2.2"
          fill="#064E3B"
        />
        <polygon
          points="24,13 27.1,19.4 34,20.3 29,25.1 30.2,32 24,28.7 17.8,32 19,25.1 14,20.3 20.9,19.4"
          stroke="#FCD34D"
          strokeWidth="1.8"
          fill="#10B981"
          fillOpacity="0.25"
        />
      </svg>
    </div>
  );
}

function StatusBadgeImage({ status }: { status: "halal" | "haram" }) {
  const [imgFailed, setImgFailed] = useState(false);
  const src = status === "halal" ? HALAL_IMAGE_URL : HARAM_IMAGE_URL;

  if (imgFailed) {
    return (
      <span
        className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white transition hover:brightness-90 ${
          status === "halal" ? "bg-emerald-700" : "bg-rose-700"
        }`}
      >
        {status === "halal" ? "✓" : "✕"}
      </span>
    );
  }

  return (
    <img
      src={src}
      alt={status === "halal" ? "Halal badge" : "Haram badge"}
      onError={() => setImgFailed(true)}
      className="h-8 w-8 shrink-0 rounded-md border border-slate-200 bg-white object-contain p-0.5 transition hover:brightness-90"
      loading="lazy"
    />
  );
}

export default function MajedIslamicExhibitionPage() {
  const [showWelcomeGate, setShowWelcomeGate] = useState<boolean>(true);
  const [audience, setAudience] = useState<AudienceMode>("kid");

  const [activeTab, setActiveTab] = useState<SectionTab>("salah");
  const [prayer, setPrayer] = useState<PrayerKey>("fajr");
  const [halalFilter, setHalalFilter] = useState<"all" | "halal" | "haram">("all");

  // Rabbana Duas state
  const [duaIndex, setDuaIndex] = useState<number>(0);
  const [duaSlideDir, setDuaSlideDir] = useState<number>(1);
  const [duaMeaningLang, setDuaMeaningLang] = useState<DuaMeaningLang>("en");

  const dragStartXRef = useRef<number | null>(null);
  const dragStartYRef = useRef<number | null>(null);
  const isHorizontalSwipeRef = useRef<boolean>(false);
  const [dragOffsetX, setDragOffsetX] = useState<number>(0);
  const [isDraggingDua, setIsDraggingDua] = useState<boolean>(false);

  // Dedicated Quiz Section state (audience -> 3 topics -> 20 questions -> final score & top score)
  const [quizAudienceChosen, setQuizAudienceChosen] = useState<boolean>(false);
  const [quizTopic, setQuizTopic] = useState<QuizTopicKey>("salah");
  const [quizStarted, setQuizStarted] = useState<boolean>(false);
  const [qIndex, setQIndex] = useState<number>(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [correctCount, setCorrectCount] = useState<number>(0);
  const [quizCompleted, setQuizCompleted] = useState<boolean>(false);
  const [topScores, setTopScores] = useState<Record<string, number>>({});

  // Zakat & Quick Search state
  const [currency, setCurrency] = useState<CurrencyCode>("INR");
  const [nisabMetal, setNisabMetal] = useState<NisabMetal>("gold");

  const [promptInput, setPromptInput] = useState<string>("");
  const [promptFeedback, setPromptFeedback] = useState<string>("");
  const [copiedSummary, setCopiedSummary] = useState<boolean>(false);

  const initialPreset = CURRENCY_CONFIGS.INR;
  const [cash, setCash] = useState<number>(10000);
  const [goldGrams, setGoldGrams] = useState<number>(22.5);
  const [goldRatePerGram, setGoldRatePerGram] = useState<number>(initialPreset.goldRatePerGram);
  const [silverRatePerGram, setSilverRatePerGram] = useState<number>(initialPreset.silverRatePerGram);

  // Salah posture step state
  const [stepIndex, setStepIndex] = useState<number>(0);
  const [autoPlay, setAutoPlay] = useState<boolean>(false);
  const [speaking, setSpeaking] = useState<boolean>(false);

  const activeCurrency = CURRENCY_CONFIGS[currency];
  const activePrayer = PRAYER_GUIDES[prayer];
  const currentStep = NAMAZ_STEPS[stepIndex] ?? NAMAZ_STEPS[0];
  const currentDua = RABBANA_DUAS[duaIndex] ?? RABBANA_DUAS[0];

  const activeQuestions = ISLAMIC_QUIZ_BANK[quizTopic] ?? ISLAMIC_QUIZ_BANK.salah;
  const currentQuestion = activeQuestions[qIndex] ?? activeQuestions[0];
  const scoreKey = `${audience}:${quizTopic}`;
  const currentTopScore = topScores[scoreKey] ?? 0;

  const nisabGrams = nisabMetal === "gold" ? GOLD_NISAB_GRAMS : SILVER_NISAB_GRAMS;
  const activeNisabRate = nisabMetal === "gold" ? goldRatePerGram : silverRatePerGram;

  const autoNisabThreshold = useMemo(
    () => Number((nisabGrams * activeNisabRate).toFixed(2)),
    [nisabGrams, activeNisabRate]
  );

  const zakatResult = useMemo(
    () =>
      calculateZakat({
        cash,
        goldGrams,
        goldRatePerGram,
        nisabThreshold: autoNisabThreshold,
      }),
    [cash, goldGrams, goldRatePerGram, autoNisabThreshold]
  );

  const filteredHalalItems = useMemo(() => {
    if (halalFilter === "all") return HALAL_HARAM_ITEMS;
    return HALAL_HARAM_ITEMS.filter((item) => item.status === halalFilter);
  }, [halalFilter]);

  function handleSlideDua(nextIndex: number) {
    const wrapped = (nextIndex + RABBANA_DUAS.length) % RABBANA_DUAS.length;
    setDuaSlideDir(nextIndex >= duaIndex ? 1 : -1);
    setDuaIndex(wrapped);
    setDragOffsetX(0);
  }

  function handleDuaPointerDown(e: React.PointerEvent<HTMLDivElement>) {
    dragStartXRef.current = e.clientX;
    dragStartYRef.current = e.clientY;
    isHorizontalSwipeRef.current = false;
    setIsDraggingDua(true);
  }

  function handleDuaPointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (!isDraggingDua || dragStartXRef.current === null || dragStartYRef.current === null) return;
    const dx = e.clientX - dragStartXRef.current;
    const dy = e.clientY - dragStartYRef.current;

    if (!isHorizontalSwipeRef.current) {
      if (Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(dy)) {
        isHorizontalSwipeRef.current = true;
        try {
          e.currentTarget.setPointerCapture(e.pointerId);
        } catch {
          // Ignore if capture is unsupported
        }
      } else if (Math.abs(dy) > 12) {
        setIsDraggingDua(false);
        setDragOffsetX(0);
        return;
      }
    }

    if (isHorizontalSwipeRef.current) {
      setDragOffsetX(dx);
    }
  }

  function finishDuaSwipe() {
    if (!isDraggingDua) return;
    const offset = dragOffsetX;
    const wasHorizontal = isHorizontalSwipeRef.current;

    setIsDraggingDua(false);
    setDragOffsetX(0);
    dragStartXRef.current = null;
    dragStartYRef.current = null;
    isHorizontalSwipeRef.current = false;

    if (!wasHorizontal) return;
    if (offset < -45) {
      handleSlideDua(duaIndex + 1);
    } else if (offset > 45) {
      handleSlideDua(duaIndex - 1);
    }
  }

  function handlePickAudienceForQuiz(level: AudienceMode) {
    setAudience(level);
    setQuizAudienceChosen(true);
    setQuizStarted(false);
    setQuizCompleted(false);
    setQIndex(0);
    setSelectedOption(null);
    setCorrectCount(0);
  }

  function handleStartTopicQuiz(topicKey: QuizTopicKey) {
    setQuizTopic(topicKey);
    setQuizStarted(true);
    setQuizCompleted(false);
    setQIndex(0);
    setSelectedOption(null);
    setCorrectCount(0);
  }

  function handleAnswerQuizOption(optionIdx: number) {
    if (selectedOption !== null || quizCompleted) return;
    setSelectedOption(optionIdx);

    const isCorrect = optionIdx === currentQuestion.correctIndex;
    const nextCorrect = isCorrect ? correctCount + 1 : correctCount;
    if (isCorrect) {
      setCorrectCount(nextCorrect);
    }

    window.setTimeout(() => {
      if (qIndex + 1 < activeQuestions.length) {
        setQIndex((prev) => prev + 1);
        setSelectedOption(null);
      } else {
        setCorrectCount(nextCorrect);
        setQuizCompleted(true);
        setTopScores((prev) => {
          const prevBest = prev[scoreKey] ?? 0;
          return {
            ...prev,
            [scoreKey]: Math.max(prevBest, nextCorrect),
          };
        });
      }
    }, 650);
  }

  function handleSelectAudience(nextMode: AudienceMode) {
    setAudience(nextMode);
    setQuizAudienceChosen(true);
    setShowWelcomeGate(false);
    if (nextMode === "kid") {
      setActiveTab("salah");
    }
  }

  function handleSelectPrayer(nextPrayer: PrayerKey) {
    setPrayer(nextPrayer);
    setStepIndex(0);
    setAutoPlay(true);
    setPromptFeedback(`Repeating ${PRAYER_GUIDES[nextPrayer].name} full Salah posture tutorial.`);
  }

  function handleRestartPrayerTutorial() {
    setStepIndex(0);
    setAutoPlay(true);
    setPromptFeedback(`Restarted full ${activePrayer.name} Salah posture tutorial from Step 1.`);
  }

  function handleSelectCurrency(nextCurrency: CurrencyCode) {
    setCurrency(nextCurrency);
    setGoldRatePerGram(CURRENCY_CONFIGS[nextCurrency].goldRatePerGram);
    setSilverRatePerGram(CURRENCY_CONFIGS[nextCurrency].silverRatePerGram);
  }

  function formatMoney(amount: number): string {
    return `${activeCurrency.symbol}${amount.toLocaleString(undefined, {
      maximumFractionDigits: 2,
    })}`;
  }

  useEffect(() => {
    if (!autoPlay) return;
    const timer = window.setInterval(() => {
      setStepIndex((prev) => (prev + 1) % NAMAZ_STEPS.length);
    }, (currentStep.durationSec || 5) * 1000);

    return () => window.clearInterval(timer);
  }, [autoPlay, currentStep.durationSec]);

  useEffect(() => {
    return () => {
      stopGuidance();
    };
  }, []);

  function getSpeechConfig(): {
    text: string;
    langMode: "arabic" | "english";
    fallbackText?: string;
  } {
    if (activeTab === "salah") {
      const modeTip =
        audience === "kid"
          ? currentStep.kidTip
          : audience === "elder"
          ? currentStep.elderNote
          : "";
      const fullArabicText = `${activePrayer.arabicName}. ${currentStep.arabic}. ${currentStep.transliteration}.`;
      const fullFallbackEnglish = `${activePrayer.name} Salah, Step ${currentStep.order}: ${currentStep.name}. ${currentStep.transliteration}. ${currentStep.instruction} ${modeTip}`.trim();

      return {
        text: fullArabicText,
        langMode: "arabic",
        fallbackText: fullFallbackEnglish,
      };
    }

    if (activeTab === "duas") {
      const spokenMeaning = duaMeaningLang === "ur" ? currentDua.meaningUr : currentDua.meaningEn;
      return {
        text: `${currentDua.arabic}. ${currentDua.transliteration}. ${spokenMeaning}`,
        langMode: "arabic",
        fallbackText: `Rabbana Dua ${currentDua.number}. ${currentDua.transliteration}. ${spokenMeaning}`,
      };
    }

    if (activeTab === "quiz") {
      return {
        text: `${currentQuestion.question}. Options: ${currentQuestion.options.join(", ")}`,
        langMode: "english",
      };
    }

    if (activeTab === "halal") {
      const spokenItems = filteredHalalItems
        .map(
          (item) =>
            `${item.title} is ${item.status}. ${
              audience === "kid" ? item.kidNote : item.reason
            }`
        )
        .join(". ");
      return {
        text: `Halal and Haram guide. ${spokenItems}`,
        langMode: "english",
      };
    }

    if (activeTab === "community") {
      return {
        text: `JIH works for community. ${COMMUNITY_INITIATIVES.map(
          (item) => `${item.title}. ${item.summary}`
        ).join(" ")}`,
        langMode: "english",
      };
    }

    return {
      text: `Zakat summary in ${activeCurrency.label}. Total wealth is ${Math.round(
        zakatResult.totalWealth
      )}. Automatic ${nisabMetal} Nisab threshold is ${Math.round(
        autoNisabThreshold
      )}. ${
        zakatResult.isAboveNisab
          ? `Above Nisab. Zakat due at 2.5 percent is ${Math.round(zakatResult.zakatDue)}.`
          : "Below Nisab, so Zakat due is zero."
      }`,
      langMode: "english",
    };
  }

  function handleToggleSpeech() {
    if (speaking) {
      stopGuidance();
      setSpeaking(false);
      return;
    }
    const cfg = getSpeechConfig();
    setSpeaking(true);
    speakGuidance(cfg.text, audience, {
      langMode: cfg.langMode,
      fallbackText: cfg.fallbackText,
      onDone: () => setSpeaking(false),
    });
  }

  function applyQuickPrompt(text: string) {
    setPromptInput(text);
    const lower = text.toLowerCase();
    const parsed = parseZakatFromText(text);

    if (lower.includes("quiz")) {
      setActiveTab("quiz");
      setQuizAudienceChosen(true);
      if (lower.includes("prophet") || lower.includes("dua")) {
        handleStartTopicQuiz("prophets-duas");
      } else if (lower.includes("quran")) {
        handleStartTopicQuiz("quranic");
      } else if (lower.includes("salah") || lower.includes("namaz")) {
        handleStartTopicQuiz("salah");
      }
      setPromptFeedback("Opened Quiz section.");
      return;
    }

    if (lower.includes("rabbana") || lower.includes("dua") || lower.includes("urdu")) {
      if (lower.includes("urdu")) setDuaMeaningLang("ur");
      setActiveTab("duas");
      setPromptFeedback("Showing Rabbana Duas slider.");
      return;
    }

    if (parsed.cash > 0 || parsed.goldGrams > 0 || lower.includes("zakat")) {
      if (parsed.cash > 0) setCash(parsed.cash);
      if (parsed.goldGrams > 0) setGoldGrams(parsed.goldGrams);
      setActiveTab("zakat");
      setPromptFeedback(
        `Parsed cash: ${parsed.cash > 0 ? parsed.cash : cash}, gold: ${
          parsed.goldGrams > 0 ? `${parsed.goldGrams}g` : `${goldGrams}g`
        } (${activeCurrency.label}).`
      );
      return;
    }

    if (lower.includes("halal") || lower.includes("haram")) {
      setActiveTab("halal");
      setPromptFeedback("Showing Halal & Haram guide.");
      return;
    }

    const matchedPrayer = (["fajr", "dhuhr", "asr", "maghrib", "isha"] as PrayerKey[]).find((p) =>
      lower.includes(p)
    );
    if (matchedPrayer) {
      setPrayer(matchedPrayer);
      setStepIndex(0);
      setAutoPlay(true);
      setActiveTab("salah");
      setPromptFeedback(`Repeating ${PRAYER_GUIDES[matchedPrayer].name} full Salah posture tutorial.`);
      return;
    }

    if (
      lower.includes("salah") ||
      lower.includes("namaz") ||
      lower.includes("ruku") ||
      lower.includes("sujood") ||
      lower.includes("takbir") ||
      lower.includes("qiyam") ||
      lower.includes("tashahhud") ||
      lower.includes("salaam") ||
      lower.includes("posture")
    ) {
      const matchedIdx = NAMAZ_STEPS.findIndex(
        (s) =>
          lower.includes(s.id.toLowerCase()) ||
          lower.includes(s.name.toLowerCase().split(" ")[0])
      );
      if (matchedIdx >= 0) {
        setStepIndex(matchedIdx);
      }
      setActiveTab("salah");
      setPromptFeedback("Switched to the visual Salah posture guide.");
      return;
    }

    setActiveTab("community");
    setPromptFeedback("Showing JIH works for community.");
  }

  function handlePromptSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = promptInput.trim();
    if (!trimmed) return;
    applyQuickPrompt(trimmed);
  }

  async function handleShareZakat() {
    const summaryText = `Zakat Summary (${activeCurrency.code})\nCash: ${formatMoney(
      cash
    )}\nGold: ${goldGrams}g (${formatMoney(zakatResult.goldValue)})\nTotal Wealth: ${formatMoney(
      zakatResult.totalWealth
    )}\nAuto Nisab (${nisabGrams}g ${nisabMetal}): ${formatMoney(
      autoNisabThreshold
    )}\nEstimated Zakat Due (2.5%): ${formatMoney(zakatResult.zakatDue)}`;

    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({ title: "Zakat Summary", text: summaryText });
        return;
      } catch {
        // Fallback to clipboard
      }
    }

    if (typeof navigator !== "undefined" && navigator.clipboard) {
      await navigator.clipboard.writeText(summaryText);
      setCopiedSummary(true);
      window.setTimeout(() => setCopiedSummary(false), 2500);
    }
  }

  function renderNavIcon(id: SectionTab) {
    if (id === "salah") return <BookOpen className="h-3.5 w-3.5 shrink-0" />;
    if (id === "duas") return <Sparkles className="h-3.5 w-3.5 shrink-0" />;
    if (id === "quiz") return <HelpCircle className="h-3.5 w-3.5 shrink-0" />;
    if (id === "halal") return <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />;
    if (id === "zakat") return <Calculator className="h-3.5 w-3.5 shrink-0" />;
    return <Users className="h-3.5 w-3.5 shrink-0" />;
  }

  const isElder = audience === "elder";

  return (
    <main
      className={`min-h-screen w-full overflow-x-hidden bg-gradient-to-b from-emerald-50/80 via-slate-50 to-emerald-50/40 text-slate-900 transition-colors ${
        isElder ? "text-base sm:text-lg" : "text-sm sm:text-[15px]"
      }`}
    >
      {showWelcomeGate && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="welcome-audience-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-emerald-950/65 p-4 backdrop-blur-xs"
        >
          <Card className="w-full max-w-md border-2 border-amber-300 bg-white shadow-xl transition hover:brightness-95">
            <CardHeader className="text-center">
              <div className="mx-auto mb-2">
                <GreenGoldLogo />
              </div>
              <Badge className="mx-auto bg-emerald-700 text-white">QR Exhibition Welcome</Badge>
              <CardTitle id="welcome-audience-title" className="mt-2 text-xl text-emerald-950 sm:text-2xl">
                Who is using the app today?
              </CardTitle>
              <CardDescription className="text-xs sm:text-sm">
                Choose your group so we can adjust text size, Salah tips, and quizzes.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-3 gap-2">
              <Button
                type="button"
                onClick={() => handleSelectAudience("kid")}
                className="h-auto flex-col gap-0.5 bg-emerald-700 py-3 text-white transition hover:bg-emerald-800 hover:brightness-95"
              >
                <span className="text-sm font-bold sm:text-base">Kid</span>
                <span className="text-[11px] font-normal text-emerald-100">Visuals & Quiz</span>
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => handleSelectAudience("teen")}
                className="h-auto flex-col gap-0.5 border-emerald-300 py-3 text-emerald-950 transition hover:bg-emerald-100 hover:brightness-95"
              >
                <span className="text-sm font-bold sm:text-base">Teen</span>
                <span className="text-[11px] font-normal text-slate-600">20-Q Quizzes</span>
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => handleSelectAudience("elder")}
                className="h-auto flex-col gap-0.5 border-emerald-300 py-3 text-emerald-950 transition hover:bg-emerald-100 hover:brightness-95"
              >
                <span className="text-sm font-bold sm:text-base">Elder</span>
                <span className="text-[11px] font-normal text-slate-600">Clear & Calm</span>
              </Button>
            </CardContent>
          </Card>
        </div>
      )}

      <div className="mx-auto w-full max-w-5xl px-3 py-4 sm:px-6 sm:py-6">
        {/* SECTION 1: HEADER */}
        <section className="rounded-2xl border border-emerald-200 bg-white p-3.5 shadow-sm transition hover:brightness-95 sm:p-5">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div className="flex min-w-0 items-start gap-2.5 sm:gap-3">
              <GreenGoldLogo />
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-1.5">
                  <Badge className="gap-1 bg-emerald-700 text-[11px] text-white transition hover:bg-emerald-800 hover:brightness-95 sm:text-xs">
                    <Smartphone className="h-3 w-3 shrink-0" />
                    QR Guide
                  </Badge>
                  <Badge
                    variant="outline"
                    className="border-emerald-300 bg-emerald-50 text-[11px] text-emerald-900 transition hover:brightness-95 sm:text-xs"
                  >
                    Jamaat-e-Islami
                  </Badge>
                  <Badge className="bg-amber-100 text-[11px] text-amber-950 capitalize transition hover:brightness-95 sm:text-xs">
                    {audience}
                  </Badge>
                </div>
                <h1
                  className={`mt-1.5 break-words font-bold tracking-tight text-emerald-950 ${
                    isElder ? "text-xl sm:text-2xl" : "text-lg sm:text-2xl"
                  }`}
                >
                  Majed Islamic Companion
                </h1>
                <p className="mt-0.5 text-xs text-slate-600 sm:text-sm">
                  Salah postures, Rabbana Duas slider, 20-question Quizzes, Halal & Haram, Zakat, and community work.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="flex flex-wrap gap-1 rounded-lg border border-emerald-200 bg-emerald-50 p-1 transition hover:brightness-95">
                {(["kid", "teen", "elder"] as AudienceMode[]).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => handlePickAudienceForQuiz(m)}
                    className={
                      audience === m
                        ? "h-8 rounded-md bg-emerald-700 px-3 text-xs font-semibold text-white capitalize transition hover:bg-emerald-800 hover:brightness-95"
                        : "h-8 rounded-md px-3 text-xs font-medium text-emerald-950 capitalize transition hover:bg-emerald-200/70 hover:brightness-95"
                    }
                  >
                    {m}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={handleToggleSpeech}
                className="inline-flex h-8 items-center gap-1.5 rounded-md border border-emerald-300 bg-white px-3 text-xs font-semibold text-emerald-950 transition hover:bg-emerald-100 hover:brightness-95"
              >
                {speaking ? (
                  <>
                    <VolumeX className="h-3.5 w-3.5 shrink-0 text-emerald-700" />
                    Stop
                  </>
                ) : (
                  <>
                    <Volume2 className="h-3.5 w-3.5 shrink-0 text-emerald-700" />
                    {activeTab === "salah" || activeTab === "duas" ? "Read (Arabic)" : "Read (English)"}
                  </>
                )}
              </button>
            </div>
          </div>
        </section>

        <GreenDivider />

        {/* SECTION 2: QUICK SEARCH & PRESETS */}
        <section className="rounded-2xl border border-emerald-200 bg-white p-3.5 shadow-sm transition hover:brightness-95 sm:p-4">
          <form onSubmit={handlePromptSubmit} className="flex flex-col gap-2.5 sm:flex-row">
            <div className="relative min-w-0 flex-1">
              <Sparkles className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-emerald-600" />
              <Input
                value={promptInput}
                onChange={(e) => setPromptInput(e.target.value)}
                placeholder='Try "quiz", "rabbana duas", "asr salah", or "15000 rs & 22.5g gold"'
                className="h-10 w-full border-emerald-200 pl-9 text-xs transition hover:brightness-95 sm:text-sm focus-visible:ring-emerald-600"
              />
            </div>
            <Button
              type="submit"
              size="sm"
              className="h-10 w-full shrink-0 bg-emerald-700 text-xs text-white transition hover:bg-emerald-800 hover:brightness-95 sm:w-auto sm:px-5 sm:text-sm"
            >
              Go
            </Button>
          </form>

          <GreenDivider />

          <div className="flex flex-wrap items-center gap-1.5 text-xs">
            <span className="font-medium text-slate-500">Quick try:</span>
            {["Quiz", "Rabbana Duas", "Asr Salah", "Halal & Haram", "15000 rs & 22.5g gold"].map(
              (sample) => (
                <button
                  key={sample}
                  type="button"
                  onClick={() => applyQuickPrompt(sample)}
                  className="max-w-full truncate rounded-full border border-emerald-300 bg-emerald-50/80 px-2.5 py-1 font-medium text-emerald-950 transition hover:bg-emerald-200/80 hover:brightness-95"
                >
                  {sample}
                </button>
              )
            )}
          </div>

          {promptFeedback && (
            <p className="mt-2 text-xs font-medium text-emerald-800">{promptFeedback}</p>
          )}
        </section>

        <GreenDivider />

        {/* SECTION 3: CLEAN NON-OVERLAPPING SECTION BAR */}
        <nav
          aria-label="Main sections"
          className="grid w-full grid-cols-2 gap-2 rounded-2xl border border-emerald-300 bg-emerald-50/90 p-2 sm:grid-cols-6"
        >
          {NAV_SECTIONS.map((sec) => {
            const isActive = activeTab === sec.id;
            return (
              <button
                key={sec.id}
                type="button"
                onClick={() => setActiveTab(sec.id)}
                className={`flex min-h-10 w-full items-center justify-center gap-1.5 rounded-xl px-2.5 py-2 text-center text-xs font-semibold transition sm:text-sm ${
                  isActive
                    ? "bg-emerald-700 text-white shadow-xs hover:bg-emerald-800 hover:brightness-95"
                    : "border border-emerald-200 bg-white text-emerald-950 hover:bg-emerald-100 hover:brightness-95"
                }`}
              >
                {renderNavIcon(sec.id)}
                <span className="leading-tight">{sec.label}</span>
              </button>
            );
          })}
        </nav>

        <GreenDivider />

        {/* SECTION 4: ACTIVE CONTENT */}
        {activeTab === "salah" && (
          <section className="space-y-4">
            <Card className="border-emerald-200 bg-white transition hover:brightness-95">
              <CardContent className="pt-4">
                <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-sm font-semibold text-emerald-950 sm:text-base">
                      Which Salah do you want to practice?
                    </p>
                    <p className="text-xs text-slate-600">
                      Pick Fajr, Dhuhr, Asr, Maghrib, or Isha to repeat the full Salah posture tutorial.
                    </p>
                  </div>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={handleRestartPrayerTutorial}
                    className="h-9 shrink-0 gap-1.5 self-start border-emerald-300 px-3 text-xs text-emerald-950 transition hover:bg-emerald-100 hover:brightness-95 sm:self-auto"
                  >
                    <RotateCcw className="h-3.5 w-3.5 shrink-0 text-emerald-700" />
                    Repeat {activePrayer.name}
                  </Button>
                </div>

                <GreenDivider />

                <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
                  {(Object.keys(PRAYER_GUIDES) as PrayerKey[]).map((key) => {
                    const p = PRAYER_GUIDES[key];
                    const selected = prayer === key;
                    return (
                      <Button
                        key={key}
                        type="button"
                        size="sm"
                        variant={selected ? "default" : "outline"}
                        onClick={() => handleSelectPrayer(key)}
                        className={
                          selected
                            ? "h-9 gap-1.5 bg-emerald-700 text-xs text-white transition hover:bg-emerald-800 hover:brightness-95 sm:text-sm"
                            : "h-9 gap-1.5 border-emerald-200 text-xs text-emerald-950 transition hover:bg-emerald-100 hover:brightness-95 sm:text-sm"
                        }
                      >
                        {key === "fajr" && <Sunrise className="h-3.5 w-3.5 shrink-0" />}
                        {key === "dhuhr" && <Sun className="h-3.5 w-3.5 shrink-0" />}
                        {key === "asr" && <CloudSun className="h-3.5 w-3.5 shrink-0" />}
                        {key === "maghrib" && <Sunset className="h-3.5 w-3.5 shrink-0" />}
                        {key === "isha" && <Moon className="h-3.5 w-3.5 shrink-0" />}
                        <span className="truncate">{p.name}</span>
                      </Button>
                    );
                  })}
                </div>

                <GreenDivider />

                <div className="rounded-lg border border-emerald-200/80 bg-emerald-50/70 p-3 text-xs text-emerald-950 transition hover:brightness-95">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <strong className="break-words">
                      {activePrayer.name} Salah: {activePrayer.rakaatNote}
                    </strong>
                    <span dir="rtl" className="text-sm font-semibold text-emerald-900">
                      {activePrayer.arabicName}
                    </span>
                  </div>
                  <p className="mt-1 break-words text-slate-700">{activePrayer.recitationFocus}</p>
                </div>
              </CardContent>
            </Card>

            <div className="flex flex-wrap gap-1.5 sm:gap-2">
              {NAMAZ_STEPS.map((s, idx) => (
                <Button
                  key={s.id}
                  type="button"
                  size="sm"
                  variant={idx === stepIndex ? "default" : "outline"}
                  onClick={() => setStepIndex(idx)}
                  className={
                    idx === stepIndex
                      ? "h-8 bg-emerald-700 px-2.5 text-xs text-white transition hover:bg-emerald-800 hover:brightness-95 sm:px-3"
                      : "h-8 border-emerald-200 bg-white px-2.5 text-xs text-emerald-950 transition hover:bg-emerald-100 hover:brightness-95 sm:px-3"
                  }
                >
                  {s.order}. {s.name.split(" ")[0]}
                </Button>
              ))}
            </div>

            <Card className="border-emerald-200 bg-white transition hover:brightness-95">
              <CardHeader className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0">
                  <Badge
                    variant="outline"
                    className="mb-1 border-emerald-300 bg-emerald-50 text-[11px] text-emerald-900 transition hover:brightness-95"
                  >
                    {activePrayer.name} Salah · Step {currentStep.order}/{NAMAZ_STEPS.length}
                  </Badge>
                  <CardTitle className="break-words text-base text-emerald-950 sm:text-lg">
                    {currentStep.name}
                  </CardTitle>
                  <CardDescription className="break-words text-xs sm:text-sm">
                    {currentStep.transliteration}
                  </CardDescription>
                </div>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setAutoPlay((prev) => !prev)}
                  className="h-9 shrink-0 gap-1.5 self-start border-emerald-300 px-3 text-xs text-emerald-950 transition hover:bg-emerald-100 hover:brightness-95 sm:self-auto"
                >
                  {autoPlay ? (
                    <Pause className="h-3.5 w-3.5 shrink-0" />
                  ) : (
                    <Play className="h-3.5 w-3.5 shrink-0" />
                  )}
                  {autoPlay ? "Pause Full" : "Play Full"}
                </Button>
              </CardHeader>

              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:items-center">
                  <div className="min-w-0 transition hover:brightness-95">
                    <NamazPostureFigure
                      posture={currentStep.id}
                      mode={audience === "teen" ? "standard" : audience}
                    />
                  </div>

                  <AnimatePresence mode="wait">
                    <motion.div
                      key={`${prayer}-${currentStep.id}`}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.2 }}
                      className="min-w-0 rounded-xl border border-emerald-200/80 bg-emerald-50/50 p-3.5 transition hover:brightness-95 sm:p-4"
                    >
                      <p dir="rtl" className="break-words text-center text-xl font-semibold text-emerald-950 sm:text-2xl">
                        {currentStep.arabic}
                      </p>
                      <GreenDivider />
                      <p className="break-words text-xs leading-relaxed text-slate-800 sm:text-sm">
                        {currentStep.instruction}
                      </p>

                      {audience === "kid" && (
                        <div className="mt-3 break-words rounded-lg border border-amber-200 bg-amber-50 p-2.5 text-xs text-amber-950 transition hover:brightness-95 sm:text-sm">
                          <strong>Kid Tip:</strong> {currentStep.kidTip}
                        </div>
                      )}

                      {audience === "elder" && (
                        <div className="mt-3 break-words rounded-lg border border-emerald-300 bg-emerald-100/75 p-2.5 text-xs text-emerald-950 transition hover:brightness-95 sm:text-sm">
                          <strong>Elder Note:</strong> {currentStep.elderNote}
                        </div>
                      )}
                    </motion.div>
                  </AnimatePresence>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={() =>
                      setStepIndex((prev) =>
                        prev === 0 ? NAMAZ_STEPS.length - 1 : prev - 1
                      )
                    }
                    className="h-9 gap-1 border-emerald-300 px-3 text-xs text-emerald-950 transition hover:bg-emerald-100 hover:brightness-95"
                  >
                    <ChevronLeft className="h-4 w-4 shrink-0" />
                    Prev
                  </Button>

                  <div className="flex flex-wrap items-center justify-center gap-1.5">
                    {NAMAZ_STEPS.map((s, idx) => (
                      <button
                        key={s.id}
                        type="button"
                        aria-label={`Go to step ${s.order}: ${s.name}`}
                        onClick={() => setStepIndex(idx)}
                        className={`h-2.5 rounded-full transition-all hover:brightness-90 ${
                          idx === stepIndex ? "w-5 bg-emerald-700" : "w-2.5 bg-emerald-200"
                        }`}
                      />
                    ))}
                  </div>

                  <Button
                    type="button"
                    size="sm"
                    onClick={() => setStepIndex((prev) => (prev + 1) % NAMAZ_STEPS.length)}
                    className="h-9 gap-1 bg-emerald-700 px-3 text-xs text-white transition hover:bg-emerald-800 hover:brightness-95"
                  >
                    Next
                    <ChevronRight className="h-4 w-4 shrink-0" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </section>
        )}

        {activeTab === "duas" && (
          <section className="space-y-4">
            <Card className="border-emerald-200 bg-white transition hover:brightness-95">
              <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0">
                  <Badge className="w-fit bg-emerald-100 text-xs text-emerald-900 hover:bg-emerald-100">
                    Quranic Supplications · Finger Slide View
                  </Badge>
                  <CardTitle className="mt-1.5 break-words text-lg text-emerald-950 sm:text-xl">
                    Rabbana Duas ({currentDua.number} / {RABBANA_DUAS.length})
                  </CardTitle>
                  <CardDescription className="break-words text-xs sm:text-sm">
                    Drag your finger left or right on the dua card to slide — switch meaning between English and Urdu.
                  </CardDescription>
                </div>

                <div className="flex w-full flex-wrap items-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 p-1 sm:w-auto">
                  <Languages className="ml-1 h-4 w-4 shrink-0 text-emerald-700" />
                  <button
                    type="button"
                    onClick={() => setDuaMeaningLang("en")}
                    className={
                      duaMeaningLang === "en"
                        ? "h-8 flex-1 rounded-md bg-emerald-700 px-2.5 text-xs font-semibold text-white transition hover:bg-emerald-800 hover:brightness-95 sm:flex-initial sm:px-3"
                        : "h-8 flex-1 rounded-md px-2.5 text-xs font-medium text-emerald-950 transition hover:bg-emerald-200/70 hover:brightness-95 sm:flex-initial sm:px-3"
                    }
                  >
                    English
                  </button>
                  <button
                    type="button"
                    onClick={() => setDuaMeaningLang("ur")}
                    className={
                      duaMeaningLang === "ur"
                        ? "h-8 flex-1 rounded-md bg-emerald-700 px-2.5 text-xs font-semibold text-white transition hover:bg-emerald-800 hover:brightness-95 sm:flex-initial sm:px-3"
                        : "h-8 flex-1 rounded-md px-2.5 text-xs font-medium text-emerald-950 transition hover:bg-emerald-200/70 hover:brightness-95 sm:flex-initial sm:px-3"
                    }
                  >
                    Urdu
                  </button>
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                <div
                  onPointerDown={handleDuaPointerDown}
                  onPointerMove={handleDuaPointerMove}
                  onPointerUp={finishDuaSwipe}
                  onPointerCancel={finishDuaSwipe}
                  style={{ touchAction: "pan-y" }}
                  className="relative cursor-grab select-none overflow-hidden rounded-2xl border-2 border-emerald-300/80 bg-emerald-50/50 p-3.5 active:cursor-grabbing sm:p-6"
                >
                  <div className="mb-2 flex items-center justify-between text-[11px] font-medium text-emerald-800/80">
                    <span>← Slide finger right for prev</span>
                    <span>Slide finger left for next →</span>
                  </div>

                  <AnimatePresence mode="wait" custom={duaSlideDir}>
                    <motion.div
                      key={`${currentDua.number}-${duaMeaningLang}`}
                      custom={duaSlideDir}
                      initial={{ opacity: 0, x: duaSlideDir * 36 }}
                      animate={{
                        opacity: 1,
                        x: dragOffsetX,
                        rotate: isDraggingDua ? dragOffsetX * 0.02 : 0,
                      }}
                      exit={{ opacity: 0, x: duaSlideDir * -36 }}
                      transition={
                        isDraggingDua
                          ? { type: "tween", duration: 0 }
                          : { type: "spring", stiffness: 320, damping: 28 }
                      }
                      className="space-y-3.5 text-center sm:space-y-4"
                    >
                      <div className="flex flex-wrap items-center justify-center gap-2">
                        <Badge className="bg-emerald-700 text-xs text-white">
                          Rabbana Dua #{currentDua.number}
                        </Badge>
                        <Badge
                          variant="outline"
                          className="border-amber-300 bg-amber-50 text-xs text-amber-950"
                        >
                          Surah {currentDua.ref}
                        </Badge>
                      </div>

                      <p
                        dir="rtl"
                        className="break-words text-xl font-bold leading-loose text-emerald-950 sm:text-3xl"
                      >
                        {currentDua.arabic}
                      </p>

                      <GreenDivider />

                      <p className="mx-auto max-w-2xl break-words text-xs italic text-slate-600 sm:text-sm">
                        {currentDua.transliteration}
                      </p>

                      <div className="mx-auto max-w-2xl rounded-xl border border-emerald-200 bg-white p-3.5 shadow-xs transition hover:brightness-95 sm:p-4">
                        <p className="mb-1 text-[11px] font-semibold uppercase tracking-wider text-emerald-700">
                          {duaMeaningLang === "ur" ? "Urdu Meaning" : "English Meaning"}
                        </p>
                        {duaMeaningLang === "ur" ? (
                          <p
                            dir="rtl"
                            className="break-words text-lg font-semibold leading-relaxed text-emerald-950 sm:text-xl"
                          >
                            {currentDua.meaningUr}
                          </p>
                        ) : (
                          <p className="break-words text-sm font-medium leading-relaxed text-slate-900 sm:text-base">
                            {currentDua.meaningEn}
                          </p>
                        )}
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>

                <GreenDivider />

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={() => handleSlideDua(duaIndex - 1)}
                    className="h-9 gap-1 border-emerald-300 px-3 text-xs font-semibold text-emerald-950 transition hover:bg-emerald-100 hover:brightness-95 sm:text-sm"
                  >
                    <ChevronLeft className="h-4 w-4 shrink-0" />
                    Prev
                  </Button>

                  <div className="flex items-center gap-1.5 sm:gap-2">
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      onClick={() => handleSlideDua(0)}
                      className="h-8 border-emerald-200 px-2 text-xs text-emerald-950 transition hover:bg-emerald-100 hover:brightness-95 sm:px-2.5"
                    >
                      #1
                    </Button>
                    <span className="text-xs font-semibold text-emerald-950 sm:text-sm">
                      {duaIndex + 1} / {RABBANA_DUAS.length}
                    </span>
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      onClick={() => handleSlideDua(RABBANA_DUAS.length - 1)}
                      className="h-8 border-emerald-200 px-2 text-xs text-emerald-950 transition hover:bg-emerald-100 hover:brightness-95 sm:px-2.5"
                    >
                      #40
                    </Button>
                  </div>

                  <Button
                    type="button"
                    size="sm"
                    onClick={() => handleSlideDua(duaIndex + 1)}
                    className="h-9 gap-1 bg-emerald-700 px-3 text-xs font-semibold text-white transition hover:bg-emerald-800 hover:brightness-95 sm:text-sm"
                  >
                    Next
                    <ChevronRight className="h-4 w-4 shrink-0" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </section>
        )}

        {/* NEW QUIZ SECTION: Audience -> 3 Topics (20 Qs each) -> Final Score & Top Score */}
        {activeTab === "quiz" && (
          <section className="space-y-4">
            <Card className="border-emerald-200 bg-white transition hover:brightness-95">
              <CardHeader>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Badge className="bg-emerald-700 text-xs text-white">
                    Islamic Quiz Arena · 20 Questions Per Topic
                  </Badge>
                  <Badge
                    variant="outline"
                    className="border-amber-300 bg-amber-50 text-xs text-amber-950"
                  >
                    Top Score: {currentTopScore} / {activeQuestions.length}
                  </Badge>
                </div>
                <CardTitle className="mt-1 text-lg text-emerald-950 sm:text-xl">
                  1. Choose Who Is Taking the Quiz
                </CardTitle>
                <CardDescription className="text-xs sm:text-sm">
                  Select Kids, Teens, or Elders below to reveal the 3 quiz topics.
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-4">
                <div className="grid grid-cols-3 gap-2">
                  {(
                    [
                      { key: "kid", label: "For Kids", sub: "Simple & friendly" },
                      { key: "teen", label: "For Teens", sub: "Challenge mode" },
                      { key: "elder", label: "For Elders", sub: "Clear & steady" },
                    ] as const
                  ).map((grp) => {
                    const active = quizAudienceChosen && audience === grp.key;
                    return (
                      <button
                        key={grp.key}
                        type="button"
                        onClick={() => handlePickAudienceForQuiz(grp.key)}
                        className={
                          active
                            ? "flex flex-col items-center rounded-xl bg-emerald-700 p-3 text-center text-white shadow-xs transition hover:bg-emerald-800 hover:brightness-95"
                            : "flex flex-col items-center rounded-xl border border-emerald-300 bg-emerald-50/50 p-3 text-center text-emerald-950 transition hover:bg-emerald-100 hover:brightness-95"
                        }
                      >
                        <span className="text-xs font-bold sm:text-sm">{grp.label}</span>
                        <span
                          className={`mt-0.5 text-[11px] ${
                            active ? "text-emerald-100" : "text-slate-600"
                          }`}
                        >
                          {grp.sub}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {quizAudienceChosen && (
                  <>
                    <GreenDivider />
                    <div>
                      <h3 className="text-sm font-bold text-emerald-950 sm:text-base">
                        2. Choose a Quiz Topic ({audience.toUpperCase()})
                      </h3>
                      <p className="mt-0.5 text-xs text-slate-600">
                        Each topic has 20 questions. Pick one to start right away.
                      </p>

                      <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-3">
                        {QUIZ_TOPICS.map((t) => {
                          const isSelectedTopic = quizTopic === t.key && quizStarted;
                          const bestForTopic = topScores[`${audience}:${t.key}`] ?? 0;
                          return (
                            <div
                              key={t.key}
                              className={`flex flex-col justify-between rounded-xl border p-3.5 transition hover:brightness-95 ${
                                isSelectedTopic
                                  ? "border-emerald-600 bg-emerald-50/80"
                                  : "border-emerald-200 bg-white"
                              }`}
                            >
                              <div>
                                <div className="flex items-center justify-between gap-2">
                                  <Badge className="bg-emerald-700 text-[11px] text-white">
                                    {t.questionCount} Qs
                                  </Badge>
                                  <span className="text-[11px] font-semibold text-amber-800">
                                    Best: {bestForTopic}/{t.questionCount}
                                  </span>
                                </div>
                                <h4 className="mt-2 text-sm font-bold text-emerald-950 sm:text-base">
                                  {t.title}
                                </h4>
                                <p className="mt-1 text-xs text-slate-600">{t.description}</p>
                              </div>

                              <Button
                                type="button"
                                size="sm"
                                onClick={() => handleStartTopicQuiz(t.key)}
                                className="mt-3 w-full bg-emerald-700 text-xs font-semibold text-white transition hover:bg-emerald-800 hover:brightness-95"
                              >
                                Start {t.shortTitle} Quiz
                              </Button>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </>
                )}

                {quizStarted && !quizCompleted && (
                  <>
                    <GreenDivider />
                    <div className="rounded-2xl border border-emerald-300 bg-emerald-50/40 p-4 sm:p-5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <Badge className="bg-emerald-700 text-xs text-white">
                          Question {qIndex + 1} of {activeQuestions.length}
                        </Badge>
                        <span className="text-xs font-semibold text-emerald-950">
                          Correct So Far: {correctCount}
                        </span>
                      </div>

                      <h4 className="mt-3 text-base font-bold text-emerald-950 sm:text-lg">
                        {currentQuestion.question}
                      </h4>

                      {audience === "kid" && (
                        <p className="mt-1.5 text-xs text-amber-900">
                          <strong>Hint:</strong> {currentQuestion.hint}
                        </p>
                      )}

                      <div className="mt-3.5 grid grid-cols-1 gap-2.5">
                        {currentQuestion.options.map((opt, idx) => {
                          const isPicked = selectedOption === idx;
                          const isRightAnswer = idx === currentQuestion.correctIndex;
                          let styleClass =
                            "border-emerald-200 bg-white text-emerald-950 hover:bg-emerald-100";

                          if (selectedOption !== null) {
                            if (isRightAnswer) {
                              styleClass =
                                "border-emerald-700 bg-emerald-700 text-white hover:bg-emerald-700";
                            } else if (isPicked) {
                              styleClass =
                                "border-rose-600 bg-rose-600 text-white hover:bg-rose-600";
                            }
                          }

                          return (
                            <button
                              key={opt}
                              type="button"
                              disabled={selectedOption !== null}
                              onClick={() => handleAnswerQuizOption(idx)}
                              className={`flex w-full items-center justify-between rounded-xl border px-4 py-3 text-left text-xs font-semibold transition sm:text-sm ${styleClass}`}
                            >
                              <span>{opt}</span>
                              {selectedOption !== null && isRightAnswer && (
                                <CheckCircle2 className="h-4 w-4 shrink-0" />
                              )}
                            </button>
                          );
                        })}
                      </div>

                      {selectedOption !== null && (
                        <p className="mt-3 rounded-lg border border-emerald-200 bg-white p-2.5 text-xs text-slate-700">
                          <strong>Note:</strong> {currentQuestion.explanation}
                        </p>
                      )}
                    </div>
                  </>
                )}

                {quizCompleted && (
                  <>
                    <GreenDivider />
                    <div className="rounded-2xl border-2 border-amber-300 bg-gradient-to-br from-emerald-900 to-emerald-800 p-5 text-center text-white">
                      <Trophy className="mx-auto h-9 w-9 text-amber-300" />
                      <h3 className="mt-2 text-xl font-bold sm:text-2xl">
                        Quiz Completed!
                      </h3>
                      <p className="mt-1 text-xs text-emerald-100 sm:text-sm">
                        Topic: {QUIZ_TOPICS.find((t) => t.key === quizTopic)?.title} · Level:{" "}
                        <span className="uppercase">{audience}</span>
                      </p>

                      <div className="mx-auto mt-4 grid max-w-md grid-cols-2 gap-3">
                        <div className="rounded-xl bg-white/10 p-3">
                          <div className="text-[11px] uppercase tracking-wider text-emerald-200">
                            Correct Answers
                          </div>
                          <div className="mt-1 text-2xl font-bold">
                            {correctCount} / {activeQuestions.length}
                          </div>
                        </div>
                        <div className="rounded-xl bg-white/10 p-3">
                          <div className="text-[11px] uppercase tracking-wider text-amber-200">
                            Top Score
                          </div>
                          <div className="mt-1 text-2xl font-bold text-amber-300">
                            {currentTopScore} / {activeQuestions.length}
                          </div>
                        </div>
                      </div>

                      <div className="mt-4 flex flex-wrap justify-center gap-2">
                        <Button
                          type="button"
                          size="sm"
                          onClick={() => handleStartTopicQuiz(quizTopic)}
                          className="gap-1.5 bg-amber-400 text-xs font-bold text-emerald-950 hover:bg-amber-300"
                        >
                          <RotateCcw className="h-3.5 w-3.5" />
                          Play Again
                        </Button>
                        <Button
                          type="button"
                          size="sm"
                          variant="outline"
                          onClick={() => {
                            setQuizStarted(false);
                            setQuizCompleted(false);
                          }}
                          className="border-emerald-300 bg-transparent text-xs font-semibold text-white hover:bg-white/10"
                        >
                          Choose Another Topic
                        </Button>
                      </div>
                    </div>
                  </>
                )}
              </CardContent>
            </Card>
          </section>
        )}

        {activeTab === "halal" && (
          <section className="space-y-4">
            <Card className="border-emerald-200 bg-white transition hover:brightness-95">
              <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0">
                  <CardTitle className="break-words text-base text-emerald-950 sm:text-lg">
                    Halal & Haram for Kids
                  </CardTitle>
                  <CardDescription className="break-words text-xs sm:text-sm">
                    Simple examples so kids learn what is Halal (allowed) and Haram (not allowed).
                  </CardDescription>
                </div>

                <div className="flex flex-wrap gap-2">
                  {(["all", "halal", "haram"] as const).map((filter) => (
                    <Button
                      key={filter}
                      type="button"
                      size="sm"
                      variant={halalFilter === filter ? "default" : "outline"}
                      onClick={() => setHalalFilter(filter)}
                      className={
                        halalFilter === filter
                          ? "h-8 bg-emerald-700 px-3 text-xs text-white capitalize transition hover:bg-emerald-800 hover:brightness-95"
                          : "h-8 border-emerald-200 px-3 text-xs text-emerald-950 capitalize transition hover:bg-emerald-100 hover:brightness-95"
                      }
                    >
                      {filter}
                    </Button>
                  ))}
                </div>
              </CardHeader>

              <CardContent>
                <GreenDivider />
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-3.5 transition hover:brightness-95 sm:p-4">
                    <div className="mb-3 flex items-center gap-2.5">
                      <StatusBadgeImage status="halal" />
                      <h3 className="text-sm font-bold text-emerald-950 sm:text-base">
                        Halal (Allowed)
                      </h3>
                    </div>
                    <div className="space-y-2.5">
                      {filteredHalalItems
                        .filter((i) => i.status === "halal")
                        .map((item) => (
                          <div
                            key={item.id}
                            className="rounded-lg border border-emerald-200 bg-white p-3 transition hover:brightness-95"
                          >
                            <div className="break-words text-xs font-semibold text-emerald-950 sm:text-sm">
                              {item.title}
                            </div>
                            <p className="mt-1 break-words text-xs font-medium text-emerald-800">
                              Kid example: {item.kidNote}
                            </p>
                            <p className="mt-1 break-words text-xs text-slate-600">{item.reason}</p>
                          </div>
                        ))}
                    </div>
                  </div>

                  <div className="rounded-xl border border-rose-200 bg-rose-50/50 p-3.5 transition hover:brightness-95 sm:p-4">
                    <div className="mb-3 flex items-center gap-2.5">
                      <StatusBadgeImage status="haram" />
                      <h3 className="text-sm font-bold text-rose-950 sm:text-base">
                        Haram (Not Allowed)
                      </h3>
                    </div>
                    <div className="space-y-2.5">
                      {filteredHalalItems
                        .filter((i) => i.status === "haram")
                        .map((item) => (
                          <div
                            key={item.id}
                            className="rounded-lg border border-rose-200 bg-white p-3 transition hover:brightness-95"
                          >
                            <div className="break-words text-xs font-semibold text-rose-950 sm:text-sm">
                              {item.title}
                            </div>
                            <p className="mt-1 break-words text-xs font-medium text-rose-800">
                              Kid example: {item.kidNote}
                            </p>
                            <p className="mt-1 break-words text-xs text-slate-600">{item.reason}</p>
                          </div>
                        ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </section>
        )}

        {activeTab === "zakat" && (
          <section className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
            <Card className="border-emerald-200 bg-white transition hover:brightness-95">
              <CardHeader>
                <CardTitle className="text-base text-emerald-950 sm:text-lg">
                  Wealth & Currency Settings
                </CardTitle>
                <CardDescription className="text-xs sm:text-sm">
                  Choose your currency and Nisab standard. Nisab is computed automatically.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3.5">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-emerald-950 sm:text-sm">
                    Currency
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {(Object.keys(CURRENCY_CONFIGS) as CurrencyCode[]).map((code) => (
                      <Button
                        key={code}
                        type="button"
                        size="sm"
                        variant={currency === code ? "default" : "outline"}
                        onClick={() => handleSelectCurrency(code)}
                        className={
                          currency === code
                            ? "h-8 bg-emerald-700 px-3 text-xs text-white transition hover:bg-emerald-800 hover:brightness-95"
                            : "h-8 border-emerald-200 px-3 text-xs text-emerald-950 transition hover:bg-emerald-100 hover:brightness-95"
                        }
                      >
                        {CURRENCY_CONFIGS[code].label}
                      </Button>
                    ))}
                  </div>
                </div>

                <GreenDivider />

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-emerald-950 sm:text-sm">
                    Automatic Nisab Standard
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setNisabMetal("gold")}
                      className={
                        nisabMetal === "gold"
                          ? "min-h-10 rounded-lg bg-emerald-700 px-2 py-2 text-[11px] font-semibold text-white transition hover:bg-emerald-800 hover:brightness-95 sm:px-3 sm:text-xs"
                          : "min-h-10 rounded-lg border border-emerald-300 bg-white px-2 py-2 text-[11px] font-medium text-emerald-950 transition hover:bg-emerald-100 hover:brightness-95 sm:px-3 sm:text-xs"
                      }
                    >
                      Gold ({GOLD_NISAB_GRAMS}g)
                    </button>
                    <button
                      type="button"
                      onClick={() => setNisabMetal("silver")}
                      className={
                        nisabMetal === "silver"
                          ? "min-h-10 rounded-lg bg-emerald-700 px-2 py-2 text-[11px] font-semibold text-white transition hover:bg-emerald-800 hover:brightness-95 sm:px-3 sm:text-xs"
                          : "min-h-10 rounded-lg border border-emerald-300 bg-white px-2 py-2 text-[11px] font-medium text-emerald-950 transition hover:bg-emerald-100 hover:brightness-95 sm:px-3 sm:text-xs"
                      }
                    >
                      Silver ({SILVER_NISAB_GRAMS}g)
                    </button>
                  </div>
                </div>

                <GreenDivider />

                <div>
                  <label className="mb-1 block text-xs font-medium sm:text-sm">
                    Cash Savings ({activeCurrency.code})
                  </label>
                  <Input
                    type="number"
                    min={0}
                    step="any"
                    value={cash}
                    onChange={(e) => setCash(Number(e.target.value) || 0)}
                    className="h-9 border-emerald-200 text-xs transition hover:brightness-95 sm:text-sm focus-visible:ring-emerald-600"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-medium sm:text-sm">
                    Gold Weight (grams)
                  </label>
                  <Input
                    type="number"
                    min={0}
                    step="any"
                    value={goldGrams}
                    onChange={(e) => setGoldGrams(Number(e.target.value) || 0)}
                    className="h-9 border-emerald-200 text-xs transition hover:brightness-95 sm:text-sm focus-visible:ring-emerald-600"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="mb-1 block truncate text-xs font-medium">
                      Gold / g ({activeCurrency.code})
                    </label>
                    <Input
                      type="number"
                      min={0}
                      step="any"
                      value={goldRatePerGram}
                      onChange={(e) => setGoldRatePerGram(Number(e.target.value) || 0)}
                      className="h-9 border-emerald-200 text-xs transition hover:brightness-95 sm:text-sm focus-visible:ring-emerald-600"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block truncate text-xs font-medium">
                      Silver / g ({activeCurrency.code})
                    </label>
                    <Input
                      type="number"
                      min={0}
                      step="any"
                      value={silverRatePerGram}
                      onChange={(e) => setSilverRatePerGram(Number(e.target.value) || 0)}
                      className="h-9 border-emerald-200 text-xs transition hover:brightness-95 sm:text-sm focus-visible:ring-emerald-600"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-emerald-200 bg-white transition hover:brightness-95">
              <CardHeader className="flex flex-row items-start justify-between gap-2">
                <div className="min-w-0">
                  <CardTitle className="text-base text-emerald-950 sm:text-lg">
                    Zakat Summary (2.5%)
                  </CardTitle>
                  <CardDescription className="text-xs sm:text-sm">
                    Auto Nisab from {nisabGrams}g {nisabMetal}.
                  </CardDescription>
                </div>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={handleShareZakat}
                  className="h-8 shrink-0 gap-1.5 border-emerald-300 px-3 text-xs text-emerald-950 transition hover:bg-emerald-100 hover:brightness-95"
                >
                  {copiedSummary ? (
                    <>
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-700" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Share2 className="h-3.5 w-3.5 shrink-0 text-emerald-700" />
                      Share
                    </>
                  )}
                </Button>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-emerald-200 bg-emerald-50/70 px-3 py-2 text-xs transition hover:brightness-95 sm:text-sm">
                  <span className="flex items-center gap-1.5 font-medium text-emerald-950">
                    <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-700" />
                    Auto Nisab ({nisabGrams}g {nisabMetal})
                  </span>
                  <span className="font-bold text-emerald-900">
                    {formatMoney(autoNisabThreshold)}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-2.5 text-xs sm:text-sm">
                  <span className="text-slate-600">Gold Value</span>
                  <span className="font-semibold">{formatMoney(zakatResult.goldValue)}</span>
                </div>

                <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-2.5 text-xs sm:text-sm">
                  <span className="text-slate-600">Total Zakatable Wealth</span>
                  <span className="font-semibold">{formatMoney(zakatResult.totalWealth)}</span>
                </div>

                <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-2.5 text-xs sm:text-sm">
                  <span className="text-slate-600">Nisab Status</span>
                  <Badge
                    className={
                      zakatResult.isAboveNisab
                        ? "bg-emerald-700 text-xs text-white hover:bg-emerald-800 hover:brightness-95"
                        : "bg-slate-200 text-xs text-slate-800 hover:bg-slate-200 hover:brightness-95"
                    }
                  >
                    {zakatResult.isAboveNisab ? "Above Nisab" : "Below Nisab"}
                  </Badge>
                </div>

                <div className="rounded-xl bg-gradient-to-r from-emerald-900 to-emerald-800 p-4 text-white transition hover:brightness-90">
                  <div className="text-[11px] uppercase tracking-wider text-emerald-200">
                    Estimated Zakat Due (2.5%)
                  </div>
                  <div className="mt-1 break-words text-2xl font-bold sm:text-3xl">
                    {formatMoney(zakatResult.zakatDue)}
                  </div>
                  <p className="mt-1 text-xs text-emerald-100/90">
                    Applies when eligible wealth meets or exceeds Nisab for one full lunar year (Hawl).
                  </p>
                </div>
              </CardContent>
            </Card>
          </section>
        )}

        {activeTab === "community" && (
          <section className="space-y-4">
            <Card className="border-emerald-200 bg-white transition hover:brightness-95">
              <CardHeader className="pb-2">
                <Badge className="w-fit gap-1 bg-emerald-100 text-xs text-emerald-900 transition hover:bg-emerald-100 hover:brightness-95">
                  <HeartHandshake className="h-3.5 w-3.5 shrink-0 text-emerald-700" />
                  Jamaat-e-Islami Hind (JIH)
                </Badge>
                <CardTitle className="mt-1.5 text-lg text-emerald-950 sm:text-xl">
                  JIH Works for Community
                </CardTitle>
                <CardDescription className="break-words text-xs sm:text-sm">
                  What Jamaat-e-Islami Hind has done: disaster relief, family rehabilitation, educational support, youth programs, and community health outreach across regions.
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-4">
                <GreenDivider />
                <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                  {COMMUNITY_INITIATIVES.map((item) => (
                    <Card
                      key={item.id}
                      className="border-emerald-200/90 bg-emerald-50/20 transition hover:brightness-95"
                    >
                      <CardHeader className="pb-2">
                        <div className="mb-3 h-36 w-full overflow-hidden rounded-xl border border-emerald-200/80 bg-emerald-950 sm:h-40">
                          <img
                            src={item.imageUrl}
                            alt={item.title}
                            className="h-full w-full object-cover transition hover:brightness-90"
                            loading="lazy"
                          />
                        </div>
                        <Badge className="w-fit bg-emerald-700 text-[11px] text-white transition hover:bg-emerald-800 hover:brightness-95">
                          {item.category}
                        </Badge>
                        <CardTitle className="mt-1.5 break-words text-base text-emerald-950">
                          {item.title}
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-2 text-xs sm:text-sm">
                        <p className="break-words leading-relaxed text-slate-700">{item.summary}</p>
                        <p className="text-xs font-semibold text-emerald-800">{item.impact}</p>
                        <a
                          href={item.imageUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-block py-1 text-xs font-medium text-emerald-700 underline underline-offset-2 transition hover:text-emerald-950 hover:brightness-90"
                        >
                          Open photo link
                        </a>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                <GreenDivider />

                <div className="flex flex-col items-start justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50/80 p-4 transition hover:brightness-95 sm:flex-row sm:items-center">
                  <div className="min-w-0">
                    <p className="break-words text-sm font-semibold text-emerald-950">
                      Want to explore more relief reports, initiatives, and updates?
                    </p>
                    <p className="break-words text-xs text-slate-600">
                      Visit the official Jamaat-e-Islami Hind website for more information.
                    </p>
                  </div>
                  <a
                    href="https://jamaateislamihind.org/eng/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-9 w-full shrink-0 items-center justify-center rounded-md bg-emerald-700 px-4 py-2 text-center text-xs font-semibold text-white transition hover:bg-emerald-800 hover:brightness-95 sm:w-auto sm:text-sm"
                  >
                    Visit Jamaat-e-Islami Hind Website
                  </a>
                </div>
              </CardContent>
            </Card>
          </section>
        )}

        <GreenDivider />

        {/* SECTION 5: FOOTER */}
        <footer className="flex flex-col items-center justify-between gap-2 rounded-2xl border border-emerald-200 bg-white px-4 py-3.5 text-center text-xs text-slate-600 shadow-sm transition hover:brightness-95 sm:flex-row sm:px-5 sm:text-left sm:text-sm">
          <p className="font-medium text-emerald-950">Copyright © AbdurRahmaan</p>
          <p className="break-all sm:break-normal">
            To know more:{" "}
            <a
              href="https://www.linkedin.com/in/abdurrahmaan999"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-emerald-700 underline underline-offset-2 transition hover:text-emerald-950 hover:brightness-90"
            >
              www.linkedin.com/in/abdurrahmaan999
            </a>
          </p>
        </footer>
      </div>
    </main>
  );
}
