import {
  EGender,
  EPaymentMethod,
  IServiceRequest,
  IUserRequest,
} from "@/shared/types";

const { BANK, BIT, PAYBOX, CREDIT, CASH } = EPaymentMethod;

const constants = {
  hiTitle: "ברוכים הבאים ל-Momento!",
  loginText:
    "עם Momento, העסק שלך זוכה ליותר חשיפה, יותר לקוחות, ופחות כאב ראש. אפשר לתזמן תורים בקלות, לעקוב אחרי הלו''ז ולנהל הכל בצורה חכמה ופשוטה",
  login: "כניסה לחשבון עסק קיים",
  signup: "רישום עסק חדש",
  whatsYourPhone: "מה מספר הטלפון שלך?",
  phoneText: "אל דאגה, המספר שלך יישאר פרטי ולא ייחשף ללקוחות",
  consentText: "אני מאשר/ת שקראתי את מדיניות הפרטיות ואת תנאי השימוש",
  next: "הבא",
  back: "הקודם",
  otpOnTheWay: "קוד אימות בדרך",
  codeSentTo: "הקוד נשלח למספר ",
  enterCodeHere: "יש להזין אותו כאן כדי להמשיך",
  changePhone: "החלף מספר טלפון",
  didntReceive: "לא קיבלתי קוד",
  someDetails: "קצת פרטים עליך",
  detailsText:
    "זה הזמן להתחיל! הפרטים האישיים מאפשרים לנו להכיר אותך טוב יותר. המידע נשמר אצלנו בלבד וישמש לתקשורת ושירות ברמה גבוהה",
  nameField: {
    label: "שם מלא",
    key: "user_name" as keyof IUserRequest,
    placeholder: "שם מלא",
  },
  birthdayField: {
    label: "תאריך לידה",
    key: "birth_date" as keyof IUserRequest,
    placeholder: "יום/חודש/שנה",
  },
  genderField: {
    label: "מגדר",
    key: "gender" as keyof IUserRequest,
    placeholder: "מגדר",
  },
  emailField: {
    label: "כתובת מייל",
    key: "email" as keyof IUserRequest,
    placeholder: "כתובת מייל",
  },
  male: "זכר",
  female: "נקבה",
  other: "אחר",
  genderOptions: [
    { id: 1, title: "זכר", value: EGender.MALE },
    { id: 2, title: "נקבה", value: EGender.FEMALE },
    { id: 3, title: "אחר", value: EGender.OTHER },
  ],
  backHome: "חזרה לעמוד הבית",
  totalSteps: 11,
  businessDetails: "פרטי העסק",
  businessDetailsText:
    "זה הרגע להציג את העסק שלך.ככה לקוחות ימצאו אותך בקלות, יבינו מה יש לך להציע ומתי אפשר לקבוע",
  businessNameField: {
    label: "שם העסק",
    key: "name" as keyof IUserRequest,
    placeholder: "שם העסק",
  },
  phoneField: {
    label: "טלפון",
    key: "display_phone" as keyof IUserRequest,
    placeholder: "טלפון",
  },
  addressField: {
    label: "כתובת העסק",
    key: "address" as keyof IUserRequest,
    placeholder: "כתובת העסק",
  },
  descriptionField: {
    label: "כמה מילים על העסק (מומלץ!)",
    key: "description" as keyof IUserRequest,
    placeholder:
      "מומלץ לשתף כמה פרטים על העסק שלך ועל השירותים שהוא מציע. אפשר לציין כמה שנים העסק פועל, אופי השירות, אם יש חניה צמודה, נגישות, אפשרות להגיע עם תינוקות, ואם השירות מיועד לקהל מסוים",
  },
  notesField: {
    label: "הערות מיוחדות ללקוחות",
    key: "notes" as keyof IUserRequest,
    placeholder:
    "מומלץ לכתוב את הדברים החשובים שעל הלקוח לדעת לפני שמגיעים לטיפול כמו: יש להגיע ללא קרמים/ קיימת חניה צמודה/ להגיע בבגדים נוחים וכו"
  },
  introCallField: {
    label: "נדרשת שיחת היכרות לפני קביעת התור הראשון",
    key: "requires_intro_call" as keyof IUserRequest,
  },
  categoryTitle: "תחום השירות",
  categoryText:
    "בחרו את התחום שבו העסק שלכם פועל כדי לעזור ללקוחות למצוא אתכם בקלות",
  servicesLike: (category: string) => `ב${category} ניתן למצוא שירותים כמו:`,
  subcategoryTitle: (name: string) => `תחומי שירותים ב${name}`,
  subcategoryText: "בחרו את התחומים של השירותים שהעסק שלכם מציע",
  subcategorySelected: (amount: number) => `${amount} קטגוריות נבחרו`,
  servicesTitle: (name: string) => `מחירון ${name}`,
  servicesText:
    "צרו מחירון מסודר לעסק שלכם, הוסיפו את זמני השירות והמחירים, וגם הודעה אישית שתישלח ללקוחות לפני התור",
  serviceType: "סוג שירות",
  serviceNameField: {
    label: "שם השירות",
    key: "name" as keyof IServiceRequest,
    placeholder: "טקסט חופשי",
  },
  serviceDurationField: {
    label: "זמן",
    key: "duration" as keyof IServiceRequest,
    placeholder: "",
  },
  servicePriceField: {
    label: "מחיר",
    key: "price" as keyof IServiceRequest,
    placeholder: "₪",
  },
  addServiceNote: "הוספת הודעה לקראת התור",
  addServiceNoteText: "ההודעה תישלח ללקוחות לפני התור ל-",
  serviceMessageField: {
    label: "נוסח ההודעה",
    key: "message" as keyof IServiceRequest,
    placeholder:
      "ספרו ללקוחות מה צריך לדעת לפני התור – מה להביא, איך להתכונן ומה חשוב לעשות או לא לעשות",
  },
  durationHours: [
    { value: 0, label: "-" },
    { value: 60, label: "שעה" },
    { value: 120, label: "שעתיים" },
    { value: 180, label: "3 שעות" },
    { value: 240, label: "4 שעות" },
    { value: 300, label: "5 שעות" },
    { value: 360, label: "6 שעות" },
    { value: 420, label: "7 שעות" },
    { value: 480, label: "8 שעות" },
    { value: 540, label: "9 שעות" },
    { value: 600, label: "10 שעות" },
    { value: 660, label: "11 שעות" },
    { value: 720, label: "12 שעות" },
  ],
  durationMinutes: [
    { value: 0, label: "0" },
    { value: 15, label: "15 דק׳" },
    { value: 30, label: "30 דק׳" },
    { value: 45, label: "45 דק׳" },
  ],
  duration: "משך התור",
  addService: "+ הוספת שירות לתמחור",
  serviceLessThan15Mins: "לא ניתן לקבוע שירות קצר מ-15 דקות",
  openingHours: "שעות פתיחה",
  openingHoursText: "השעות שתזינו כאן יופיעו ללקוחות כאפשרויות לקביעת תורים",
  addToMoreDays: "הוספת טווחי שעות אלו לימים נוספים",
  chooseAll: "בחר הכל",
  dayTitle: (day: string) => `יום ${day}׳`,
  openingHoursTitle: (days: string[]) => `שעות פתיחה יום ${days.join("', ")}'`,
  closed: "סגור",
  startTimeField: {
    label: "משעה",
    key: "start",
    placeholder: "00:00",
  },
  endTimeField: {
    label: "עד שעה",
    key: "end",
    placeholder: "00:00",
  },
  paymentMethods: "דרכי תשלום",
  paymentMethodsText: "איך נוח לכם לקבל תשלום?",
  paymentTextMap: {
    [BIT]: "Bit",
    [PAYBOX]: "Paybox",
    [CREDIT]: "אשראי",
    [BANK]: "העברה בנקאית",
    [CASH]: "מזומן",
  } as Record<EPaymentMethod, string>,
  imagesTitle: "תמונות ותוכן",
  imagesText:
    "העלו תמונות ותכנים שמציגים את העבודות שלכם, מרחיבים את החשיפה ומעוררים עניין אצל לקוחות",
  logo: "לוגו",
  addImages: "הוספת תמונות שיוצגו בדף העסק שלך",
  socialFields: [
    {
      label: "לינק לעמוד אינסטגרם",
      key: "instagram_link",
      placeholder: "https://",
    },
    {
      label: "לינק לעמוד טיקטוק",
      key: "tiktok_link",
      placeholder: "https://",
    },
    {
      label: "לינק לעמוד פייסבוק",
      key: "facebook_link",
      placeholder: "https://",
    },
  ],
  calendarTitle: "עוד קצת ואנחנו מסיימים",
  calendarText:
    "כדי שהלקוחות יוכלו לקבוע תורים רק בזמנים שנוחים לכם, פשוט בחרו את היומן וסנכרנו אותו איתנו",
  connectGoogle: "חיבור יומן של גוגל",
  connectApple: "חיבור יומן של אפל",
  finishedSignupTitle: (name: string) => `${name}, איזה מרגש...`,
  finishedSignupText:
    "הפרופיל שלך נשלח לבדיקה – עדכון יגיע ממש בקרוב למייל ולאפליקציה. יש למה לצפות!",
  finishedSignupBottom: "תוך כמה רגעים נעביר אותך לדף הבית…",
  lastPush: "פוש אחרון!",
  lastPushText:
    "פרופיל עסק מלא עוזר לך לבלוט, להגיע ליותר לקוחות ולהגדיל את החשיפה שלך משמעותית",
  addSubcategories: "הוספת תחומי שירותים לתמחור",
  services: "שירותים",
  overlapError: "יש לוודא שאין חפיפות בין שעות הפתיחה",
  flippedError: "יש לוודא שהשעה ההתחלתית לא מאוחרת מהשעה הסופית",
};

export default constants;
