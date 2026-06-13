import { DiceActivity, CategoryId } from '../types';

// Using a subset of items to represent the massive lists.
// In a full production scenario this would be fetched from a database or bundled in a larger file.

export const activities: DiceActivity[] = [
  // ROMANTIC
  { id: 'rom_1', categoryId: 'romantic', content: { en: 'Say three things you love about your partner', fa: 'سه چیز که در مورد شریک زندگی خود دوست دارید را بگویید', ar: 'قل ثلاثة أشياء تحبها في شريكك' } },
  { id: 'rom_2', categoryId: 'romantic', content: { en: 'Plan a future date together', fa: 'یک قرار آینده را با هم برنامه ریزی کنید', ar: 'خطط لموعد مستقبلي معًا' } },
  { id: 'rom_3', categoryId: 'romantic', content: { en: 'Share a favorite memory of the two of you', fa: 'یک خاطره مورد علاقه از خودتان به اشتراک بگذارید', ar: 'شارك ذكرى مفضلة لكما' } },
  { id: 'rom_4', categoryId: 'romantic', content: { en: 'Give your partner a sincere compliment', fa: 'یک تعریف صمیمانه از شریک زندگی خود داشته باشید', ar: 'قدم لشريكك مجاملة صادقة' } },
  
  // CONVERSATION
  { id: 'conv_1', categoryId: 'conversation', content: { en: 'What is your biggest dream right now?', fa: 'بزرگترین رویای شما در حال حاضر چیست؟', ar: 'ما هو حلمك الأكبر الآن؟' } },
  { id: 'conv_2', categoryId: 'conversation', content: { en: 'What makes you feel most loved?', fa: 'چه چیزی باعث می شود احساس کنید بیشتر دوست داشته شده اید؟', ar: 'ما الذي يجعلك تشعر بأنك محبوب أكثر؟' } },
  { id: 'conv_3', categoryId: 'conversation', content: { en: 'What is your favorite childhood memory?', fa: 'خاطره مورد علاقه دوران کودکی شما چیست؟', ar: 'ما هي ذكرى طفولتك المفضلة؟' } },
  { id: 'conv_4', categoryId: 'conversation', content: { en: 'What is a goal you have for us this year?', fa: 'امسال چه هدفی برای ما دارید؟', ar: 'ما هو الهدف الذي حددته لنا هذا العام؟' } },

  // ADVENTURE
  { id: 'adv_1', categoryId: 'adventure', content: { en: 'Cook a new recipe together this week', fa: 'این هفته یک دستور غذای جدید را با هم بپزید', ar: 'اطبخا وصفة جديدة معًا هذا الأسبوع' } },
  { id: 'adv_2', categoryId: 'adventure', content: { en: 'Take a long walk together without phones', fa: 'با هم بدون تلفن قدم بزنید', ar: 'خذ نزهة طويلة معًا بدون هواتف' } },
  { id: 'adv_3', categoryId: 'adventure', content: { en: 'Watch a movie neither of you has seen', fa: 'فیلمی را تماشا کنید که هیچ کدام ندیده اید', ar: 'شاهد فيلمًا لم يره أي منكما' } },
  { id: 'adv_4', categoryId: 'adventure', content: { en: 'Visit a new place in your city', fa: 'از مکان جدیدی در شهر خود دیدن کنید', ar: 'قم بزيارة مكان جديد في مدينتك' } },

  // INTIMACY
  { id: 'int_1', categoryId: 'intimacy', content: { en: 'Hold hands for five straight minutes', fa: 'پنج دقیقه متوالی دست همدیگر را بگیرید', ar: 'امسكا أيدي بعضكما لمدة خمس دقائق متتالية' } },
  { id: 'int_2', categoryId: 'intimacy', content: { en: 'Give a relaxing 10-minute shoulder massage', fa: 'یک ماساژ شانه 10 دقیقه ای آرام بخش بدهید', ar: 'قدم تدليكًا مريحًا للكتف لمدة 10 دقائق' } },
  { id: 'int_3', categoryId: 'intimacy', content: { en: 'Hug intimately for thirty seconds', fa: 'سی ثانیه همدیگر را صمیمانه در آغوش بگیرید', ar: 'عانق بحميمية لمدة ثلاثين ثانية' } },
  { id: 'int_4', categoryId: 'intimacy', content: { en: 'Maintain silent eye contact for two minutes', fa: 'ارتباط چشمی خود را به مدت دو دقیقه حفظ کنید', ar: 'حافظ على اتصال العين الصامت لمدة دقيقتين' } },

  // WELLNESS
  { id: 'well_1', categoryId: 'wellness', content: { en: 'Share three things you are grateful for today', fa: 'سه چیز که امروز بابت آنها سپاسگزارید را به اشتراک بگذارید', ar: 'شارك ثلاثة أشياء تشعر بالامتنان لها اليوم' } },
  { id: 'well_2', categoryId: 'wellness', content: { en: 'Do a 5-minute deep breathing exercise together', fa: 'یک تمرین تنفس عمیق 5 دقیقه ای را با هم انجام دهید', ar: 'قم بتمرين تنفس عميق لمدة 5 دقائق معًا' } },
  { id: 'well_3', categoryId: 'wellness', content: { en: 'Discuss one stressor and how the other can help', fa: 'در مورد یک عامل استرس زا و اینکه چگونه دیگری می تواند کمک کند بحث کنید', ar: 'ناقش مصدر قلق واحد وكيف يمكن للآخر المساعدة' } },
  { id: 'well_4', categoryId: 'wellness', content: { en: 'Do a trust fall or trust-building physical exercise', fa: 'یک تمرین اعتمادسازی فیزیکی انجام دهید', ar: 'قم بتمرين بناء الثقة البدني' } },

  // FANTASY
  { id: 'fnt_1', categoryId: 'fantasy', content: { en: 'Try the Spooning position for deep intimacy', fa: 'پوزیشن قاشقی را برای صمیمیت عمیق امتحان کنید', ar: 'جرب وضعية الملعقة لحميمية عميقة' } },
  { id: 'fnt_2', categoryId: 'fantasy', content: { en: 'Explore the Lotus position for eye contact and closeness', fa: 'پوزیشن لوتوس (نیلوفر آبی) را برای ارتباط چشمی و نزدیکی کاوش کنید', ar: 'اكتشف وضعية اللوتس للتواصل البصري والتقارب' } },
  { id: 'fnt_3', categoryId: 'fantasy', content: { en: 'Switch things up with the Cowgirl position focusing on rhythm', fa: 'با پوزیشن دختر گاوچران با تمرکز روی ریتم، تنوع ایجاد کنید', ar: 'غير الأمور مع وضعية راعية البقر مع التركيز على الإيقاع' } },
  { id: 'fnt_4', categoryId: 'fantasy', content: { en: 'Enjoy slow romance with the Missionary position intertwined', fa: 'از یک عاشقانه آرام با پوزیشن میسیونری در هم تنیده لذت ببرید', ar: 'استمتع بالرومانسية البطيئة مع الوضع التبشيري المتشابك' } },

  // DAILY CHALLENGES (Mixed difficulty)
  { id: 'dc_1', categoryId: 'daily_challenge', difficulty: 'easy', content: { en: 'Leave a sweet sticky note for your partner', fa: 'یک یادداشت چسبناک شیرین برای شریک زندگی خود بگذارید', ar: 'اترك ملاحظة لاصقة حلوة لشريكك' } },
  { id: 'dc_2', categoryId: 'daily_challenge', difficulty: 'medium', content: { en: 'Recreate your first date at home', fa: 'اولین قرار خود را در خانه بازسازی کنید', ar: 'أعد إنشاء موعدك الأول في المنزل' } },
  { id: 'dc_3', categoryId: 'daily_challenge', difficulty: 'hard', content: { en: 'Write a heartfelt letter to your partner and read it aloud', fa: 'نامه ای صمیمانه به شریک زندگی خود بنویسید و آن را با صدای بلند بخوانید', ar: 'اكتب رسالة من القلب لشريكك واقرأها بصوت عالٍ' } },
];

export const getActivitiesByCategory = (catId: CategoryId) =>
  activities.filter(a => a.categoryId === catId);
