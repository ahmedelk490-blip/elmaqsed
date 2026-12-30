// Starting text of the terms page (الشروط والأحكام، سياسة الاسترداد، سياسة الخصوصية). The client edits it from the
// control panel (single "legal"); a line that starts with "# " is a heading, every other line a paragraph.
// No figures or promises here that the client has not given: refund percentages and deadlines go in from the panel.
export type Legal = { terms: string[]; refund: string[]; privacy: string[]; termsEn: string[]; refundEn: string[]; privacyEn: string[] };

export const LEGAL_DEFAULT: Legal = {
  terms: [
    "# الخدمات",
    "المقصد شركة سياحة وسفر تقدّم الباقات السياحية، حجز الفنادق، تأجير السيارات، التوصيل من وإلى المطار، شرائح eSIM، واستشارات وتجهيز طلبات التأشيرات.",
    "استخدامك للموقع أو إرسالك طلباً من خلاله يعني موافقتك على هذه الشروط.",
    "# التأشيرات",
    "قرار منح التأشيرة يعود إلى السفارة أو الجهة الحكومية المختصة وحدها، ولا تستطيع أي جهة ضمان قبول الطلب. دورنا هو الاستشارة وتجهيز الملف وحجز الموعد والمتابعة.",
    "# الأسعار والدفع",
    "نوضّح لك السعر وما يشمله وما لا يشمله قبل البدء، ويُعتمد الحجز بعد تأكيده كتابياً.",
    "رسوم السفارات ومراكز التأشيرات وأسعار الفنادق وشركات الطيران والتأجير تحددها تلك الجهات، وقد تتغير قبل إتمام الحجز.",
    "# التزامات العميل",
    "يلتزم العميل بتقديم بيانات ومستندات صحيحة وكاملة وفي الوقت المطلوب، ولا نتحمل مسؤولية التأخير أو الرفض الناتج عن بيانات غير صحيحة أو ناقصة.",
    "# مزودو الخدمة",
    "الفنادق وشركات الطيران وشركات تأجير السيارات ومزودو شرائح eSIM جهات مستقلة، وتطبّق على الحجز شروطها الخاصة إلى جانب هذه الشروط.",
    "# تعديل الشروط",
    "قد نحدّث هذه الشروط من وقت لآخر، وتسري النسخة المنشورة على الموقع وقت إرسال الطلب.",
  ],
  refund: [
    "# المبدأ العام",
    "تختلف إمكانية الإلغاء والاسترداد حسب نوع الخدمة، ونوضّح لك شروط الإلغاء والاسترداد الخاصة بكل حجز كتابياً قبل الدفع.",
    "# رسوم الجهات الأخرى",
    "رسوم السفارات ومراكز التأشيرات وما يُدفع للفنادق وشركات الطيران ومزودي الخدمة يخضع لسياسات تلك الجهات في الإلغاء والاسترداد.",
    "# رفض التأشيرة",
    "رفض الطلب من السفارة لا يُلزم السفارة أو مركز التأشيرات برد رسومهما، وتخضع أتعاب خدماتنا للشروط المتفق عليها عند الطلب.",
    "# كيف تطلب الإلغاء أو الاسترداد",
    "راسلنا عبر واتساب أو البريد الإلكتروني مع اسمك وتفاصيل الحجز وسبب الإلغاء، ونرد عليك خلال 24 ساعة.",
    "يُعاد المبلغ المستحق بنفس وسيلة الدفع المستخدمة ما لم نتفق على غير ذلك.",
  ],
  privacy: [
    "# البيانات التي نجمعها",
    "عند تعبئة نموذج طلب أو تواصل: الاسم، رقم الهاتف، البريد الإلكتروني، وتفاصيل الرحلة مثل الوجهة والتواريخ وعدد المسافرين والجنسية. وعند تجهيز طلبك قد نطلب المستندات اللازمة للخدمة.",
    "# كيف نستخدمها",
    "نستخدم بياناتك للرد عليك وتنفيذ الخدمة التي طلبتها فقط، ولا نبيع بياناتك لأي جهة.",
    "# مع من نشاركها",
    "نشارك ما يلزم فقط مع الجهات التي تنفّذ خدمتك، مثل السفارات ومراكز التأشيرات والفنادق وشركات التأجير، أو إذا طلبتها جهة رسمية وفق النظام.",
    "# أزرار الاتصال وواتساب",
    "عند الضغط على زر اتصال أو واتساب نسجّل نوع الزر والصفحة ونوع الجهاز لتحسين خدمتنا، دون اسمك أو رقمك. والمحادثة على واتساب تخضع أيضاً لسياسة خصوصية واتساب.",
    "# ملفات تعريف الارتباط",
    "يستخدم الموقع ملف تعريف ارتباط واحداً لحفظ لغة العرض (العربية أو الإنجليزية)، ولا يستخدم ملفات إعلانية أو أدوات تتبع من جهات خارجية.",
    "# الحفظ والحماية",
    "تُحفظ البيانات على خوادم الموقع، ولا يطّلع عليها إلا فريقنا المخوّل بخدمتك.",
    "# حقوقك",
    "يحق لك طلب الاطلاع على بياناتك أو تصحيحها أو حذفها في أي وقت بالتواصل معنا.",
  ],
  termsEn: [
    "# Services",
    "ELMAQSED is a travel and tourism company offering holiday packages, hotel bookings, car rental, airport transfers, eSIM and visa consulting and application preparation.",
    "Using the site or sending a request through it means you accept these terms.",
    "# Visas",
    "The decision to grant a visa rests with the embassy or the competent authority alone, and no one can guarantee an approval. Our role is advice, preparing the file, booking the appointment and follow-up.",
    "# Prices and payment",
    "We tell you the price, what it includes and what it does not before we start, and a booking is confirmed in writing.",
    "Embassy and visa-centre fees and the prices of hotels, airlines and rental companies are set by those parties and may change before the booking is completed.",
    "# Your obligations",
    "You provide correct and complete information and documents on time. We are not responsible for delays or refusals caused by incorrect or missing information.",
    "# Service providers",
    "Hotels, airlines, car rental companies and eSIM providers are independent parties, and their own terms apply to the booking alongside these terms.",
    "# Changes",
    "We may update these terms from time to time; the version published on the site when you send your request applies.",
  ],
  refundEn: [
    "# General rule",
    "Whether a booking can be cancelled and refunded depends on the service. We give you the cancellation and refund terms of each booking in writing before you pay.",
    "# Fees of other parties",
    "Embassy and visa-centre fees and amounts paid to hotels, airlines and service providers follow those parties' own cancellation and refund policies.",
    "# Visa refusal",
    "A refusal does not oblige the embassy or visa centre to return their fees; our service fees follow the terms agreed when you ordered.",
    "# How to ask for a cancellation or refund",
    "Message us on WhatsApp or by email with your name, the booking details and the reason, and we reply within 24 hours.",
    "Any amount due is returned by the payment method you used unless we agree otherwise.",
  ],
  privacyEn: [
    "# What we collect",
    "When you fill in a request or contact form: your name, phone number, email and trip details such as destination, dates, number of travellers and nationality. To prepare your request we may ask for the documents the service needs.",
    "# How we use it",
    "We use your data only to reply to you and deliver the service you asked for. We never sell your data.",
    "# Who we share it with",
    "Only what is needed with the parties that deliver your service, such as embassies, visa centres, hotels and rental companies, or an official authority when the law requires it.",
    "# Call and WhatsApp buttons",
    "When you tap a call or WhatsApp button we record the button, the page and the device type to improve our service, without your name or number. Chats on WhatsApp are also covered by WhatsApp's privacy policy.",
    "# Cookies",
    "The site uses one cookie to remember your display language (Arabic or English). It uses no advertising cookies and no third-party tracking tools.",
    "# Storage and protection",
    "Data is kept on the site's servers and only our team members who serve you can see it.",
    "# Your rights",
    "You can ask to see, correct or delete your data at any time by contacting us.",
  ],
};

/** The stored text, falling back to the starting text for any part that is still empty. */
export function legalOf(stored?: Partial<Legal>): Legal {
  const out = { ...LEGAL_DEFAULT };
  for (const k of Object.keys(out) as (keyof Legal)[]) if (stored?.[k]?.length) out[k] = stored[k]!;
  return out;
}
