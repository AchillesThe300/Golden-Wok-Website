// ================= Language strings =================
const I18N = {
  en: {
    nav_about: "About", nav_menu: "Menu", nav_hours: "Hours & Location", nav_contact: "Contact", f_hours: "Hours",
    cart: "Cart", order_online: "Order Online", kicker: "Lexington, Kentucky",
    hero_sub: "Traditional Chinese cooking, handcrafted to order in our open kitchen. Szechuan, Hunan, Mandarin and New York style.",
    hero_order: "Order Pickup or Delivery", hero_menu: "View Menu",
    open_now: "Open now · until {t}", closed_today: "Closed today · opens {d} at {t}", closed_now: "Closed now · opens {t}", closed_next: "Closed now · opens {d} at {t}", combo: "Combo", size: "Size", size_pt: "Pint", size_qt: "Quart", size_sm: "Small", size_lg: "Large",
    about_eyebrow: "Our Story", about_title: "Fresh food, cooked to order",
    about_p1: "Welcome to Golden Wok, a traditional Chinese restaurant in Lexington. Every dish is cooked to order in our open kitchen, where you can watch the wok at work and taste the difference fresh ingredients make.",
    about_p2: "We honor time-tested Chinese cooking and bring it to today's diners with fresh, bold flavors. Come hungry, and expect more than you planned for.",
    p1_t: "Cooked to order", p1_p: "Nothing sits under a heat lamp. Each plate is made when you order it.",
    p2_t: "Open kitchen", p2_p: "Clean, immaculate and transparent, from the wok to your table.",
    p3_t: "Four regional styles", p3_p: "Szechuan, Hunan, Mandarin and New York style under one roof.",
    cu_eyebrow: "What We Serve", cu_title: "Our cuisines",
    cu_lead: "From bold, numbing Szechuan heat to the gentle, savory sauces of Mandarin cooking, there is something for every palate.",
    cu1_t: "Szechuan", cu1_p: "Bold, numbing spice and chili-forward flavor.",
    cu2_t: "Hunan", cu2_p: "Fiery, savory dishes with a smoky edge.",
    cu3_t: "Mandarin", cu3_p: "Delicate sauces and balanced, classic cooking.",
    cu4_t: "New York Style", cu4_p: "Crowd favorites: egg rolls, lo mein and sweet and sour.",
    menu_eyebrow: "Menu", menu_title: "Our Menu",
    menu_lead: "Prices are as listed on our online menu. Items marked (+) come in two sizes, and the price shown is for the smaller one. Pick the larger one in your cart. The restaurant confirms the final total.",
    tab_all: "All", tab_starters: "Appetizers & Soups", tab_rice: "Rice & Noodles", tab_entrees: "Entrées", tab_specialties: "Chef's Specialties", tab_combos: "Combinations", tab_sides: "Sides",
    menu_foot: "Pickup estimate: about 20 minutes. Delivery: about 45 minutes. Delivery fee $3 within 4 miles, $15 minimum.",
    sec_appetizers: "Appetizers", sec_soups: "Soups", sec_fried: "Fried Rice", sec_chow: "Chow Mein", sec_lo: "Lo Mein", sec_mei: "Chow Mei Fun", sec_egg: "Egg Foo Young",
    sec_chicken: "Chicken", sec_pork: "Pork", sec_beef: "Beef", sec_seafood: "Seafood", sec_chef: "Chef's Specialties", sec_combo: "Combination Platters", sec_sides: "Side Orders",
    note_soups: "Soups with noodles are available.", note_chow: "Served with dry noodles and white rice.", note_lo: "Soft noodles.",
    note_rice: "Served with white rice.", note_combo: "Served with egg roll and fried rice.",
    visit_eyebrow: "Visit Us", visit_title: "Hours", hours_title: "Hours",
    hours_fine: "Pickup and delivery hours are the same. Hours may change on holidays.",
    loc_title: "Find us", svc_dine: "Dine-in", svc_pickup: "Pickup", svc_delivery: "Delivery (within 4 miles)", directions: "Get Directions",
    closed: "Closed", day_mon: "Monday", day_tue: "Tuesday", day_wed: "Wednesday", day_thu: "Thursday", day_fri: "Friday", day_sat: "Saturday", day_sun: "Sunday",
    find_eyebrow: "Find us", find_title: "Our location",
    deals_title: "Coupons & specials", deals_p: "Check our current coupons before you order and save on your next pickup or delivery.", deals_btn: "See coupons",
    cat_eyebrow: "Groups & events", cat_title: "Feeding a crowd?",
    cat_p: "Planning a family dinner, office lunch or party? Call us at (859) 266-0538 to talk through large orders before you come in.",
    gal_eyebrow: "Gallery", gal_title: "A look inside", tile1: "Dish photo", tile2: "Open kitchen", tile3: "Dining room", tile4: "Our team",
    faq_eyebrow: "Questions", faq_title: "Frequently asked",
    q1: "Do you deliver?", a1: "Yes. Delivery is available within 4 miles for a $3 fee, with a $15 minimum order. Pickup is also available.",
    q2: "How long does it take?", a2: "Pickup is about 20 minutes and delivery is about 45 minutes. Times can change during busy periods.",
    q3: "How do I pay?", a3: "Payment is completed on our secure online ordering page. Tax is added at payment.",
    q4: "Can I request a spice level or note an allergy?", a4: "Yes. Add it in the special instructions when you order, or call us. Please tell us about any allergies before you order.",
    q5: "Are your hours different on holidays?", a5: "Yes, sometimes. Check the hours on this page or call ahead before you visit.",
    con_eyebrow: "Get In Touch", con_title: "Ready to order?", con_p: "Order online for pickup or delivery, or call us directly and we'll take care of you.",
    con_order: "Order Online", con_call: "Call (859) 266-0538",
    band_title: "Hungry? We're cooking it fresh.", band_p: "Pickup or delivery, straight from our wok to your door.", band_btn: "Start Your Order",
    cart_title: "Your order", cart_empty: "Your cart is empty. Add items from the menu.",
    cart_plus: "Choose a size where one is offered. The restaurant confirms the final total.",
    each: "{p} each", remove_one: "Remove one", add_one: "Add one", add_label: "Add {n} to order",
    checkout: "Checkout", subtotal: "Subtotal", delivery_fee: "Delivery fee", est_total: "Estimated total (before tax)",
    how: "How would you like it?", pickup_opt: "Pickup (about 20 min)", delivery_opt: "Delivery (about 45 min)",
    f_name: "Name", f_phone: "Phone", f_addr: "Delivery address", f_when: "When", f_notes: "Special instructions (optional)",
    when_asap: "As soon as possible", when_30: "In 30 minutes", when_60: "In 1 hour",
    pay_note: "Payment is completed on the restaurant's secure online ordering page. This page does not collect card details. Tax is added at payment.",
    continue_pay: "Continue to payment", summary_ready: "Order summary ready", open_pay: "Open ordering page to pay",
    copied: "Copied to your clipboard. Open the ordering page, paste or re-enter these items, and pay there.",
    copy_manual: "Copy the summary below, then open the ordering page to pay.",
    err_name: "Please enter your name.", err_phone: "Please enter a valid phone number.", err_addr: "Please enter a delivery address.",
    err_min: "Delivery minimum is {min}. Add {more} more, or choose pickup.",
    rev_eyebrow: "Reviews", rev_title: "Tell us how we did", rev_p: "Your feedback helps us keep every dish cooked to order at its best. Read what others say or share your own.", rev_google: "Read or write reviews on Google", rev_yelp: "Review us on Yelp", rev_card1_t: "Google reviews", rev_card1_p: "See what guests say on Google Maps and share your own experience.", rev_card2_t: "Yelp reviews", rev_card2_p: "Read reviews and browse photos from our diners on Yelp.", rev_card3_t: "Tell us directly", rev_card3_p: "Have feedback or an idea? Call us at (859) 266-0538 and we will listen.", rev_go: "Read more →", rev_go2: "Get in touch →",
    zod_eyebrow: "Chinese zodiac", zod_title: "Year of the Horse", zod_p: "2026 is the Year of the Horse. Lunar New Year 2027 begins the Year of the Goat.",
    tip_eyebrow: "Tipping", tip_title: "Tip your team", tip_p: "Pick a percentage and enter your subtotal to see the amount.", tip_bill: "Subtotal (before tax)", tip_rec: "Recommended", tip_amount: "Tip", tip_total: "Total", tip_note: "Add your tip on our secure ordering page when you check out.",
    tip_custom: "Custom",
    acc_eyebrow: "Your account", acc_title: "Log in or create an account", acc_p: "Save your details for faster ordering.", acc_login_t: "Returning customer?", acc_login_p: "Log in to see your saved details.", acc_login_btn: "Log in", acc_new_t: "First time here?", acc_b1: "Save your addresses for faster checkout", acc_b2: "See your past orders", acc_b3: "Get exclusive deals and coupons", acc_btn: "Create account",
    login_eyebrow: "Member login", login_title: "Login", login_p: "Sign in to save your details and see past orders.", login_note: "You'll sign in securely on our account page.", login_btn: "Sign in", login_forgot: "Forgot password?",
    rights: "All rights reserved.", m_call: "Call (859)\u00a0266\u20110538", m_order: "Order online",
  },
  zh: {
    nav_about: "关于我们", nav_menu: "菜单", nav_hours: "营业时间", nav_contact: "联系我们", f_hours: "营业时间",
    cart: "购物车", order_online: "网上点餐", kicker: "肯塔基州 列克星敦",
    hero_sub: "传统中式烹饪，开放式厨房现点现做。四川、湖南、官府与纽约风味。",
    hero_order: "自取或外送", hero_menu: "查看菜单",
    open_now: "营业中 · 营业至 {t}", closed_today: "今日休息 · {d} {t} 开门", closed_now: "现在打烊 · {t} 开门", closed_next: "现在打烊 · {d} {t} 开门", combo: "套餐", size: "份量", size_pt: "小份", size_qt: "大份", size_sm: "小", size_lg: "大",
    about_eyebrow: "我们的故事", about_title: "新鲜食材，现点现做",
    about_p1: "欢迎光临金镬中餐厅（Golden Wok），这是一家位于列克星敦的传统中式餐厅。每道菜都在我们洁净的开放式厨房现场烹制，只使用最优质、最新鲜的食材。",
    about_p2: "我们传承经典的烹饪传统，为追求美味的食客带来新鲜、有风味的选择。您总能品尝到超出预期的美味。",
    p1_t: "现点现做", p1_p: "绝不让菜品在保温灯下等候，每一份都是您点单后才烹制。",
    p2_t: "开放式厨房", p2_p: "从锅到餐桌，干净、透明。",
    p3_t: "四大地方风味", p3_p: "四川、湖南、官府与纽约风味，同在一店。",
    cu_eyebrow: "招牌风味", cu_title: "我们的菜系",
    cu_lead: "从浓烈麻辣的四川风味，到温润鲜美的官府菜，总有一款适合您的口味。",
    cu1_t: "四川", cu1_p: "浓郁麻辣，层次鲜明。",
    cu2_t: "湖南", cu2_p: "香辣鲜咸，带有烟熏风味。",
    cu3_t: "官府", cu3_p: "酱汁细腻，口味均衡，经典传统。",
    cu4_t: "纽约风味", cu4_p: "人气之选：春卷、捞面与糖醋菜。",
    menu_eyebrow: "菜单", menu_title: "我们的菜单",
    menu_lead: "价格以网上菜单为准。标有 (+) 的菜品有两种份量，所示为小份价格，可在购物车中选择大份，最终价格以餐厅确认为准。",
    tab_all: "全部", tab_starters: "开胃菜与汤", tab_rice: "炒饭与面", tab_entrees: "主菜", tab_specialties: "招牌菜", tab_combos: "套餐", tab_sides: "配菜",
    menu_foot: "自取约 20 分钟，外送约 45 分钟。外送费 $3（4 英里内），最低消费 $15。",
    sec_appetizers: "开胃菜", sec_soups: "汤", sec_fried: "炒饭", sec_chow: "炒面", sec_lo: "捞面", sec_mei: "炒米粉", sec_egg: "芙蓉蛋",
    sec_chicken: "鸡", sec_pork: "猪肉", sec_beef: "牛肉", sec_seafood: "海鲜", sec_chef: "招牌菜", sec_combo: "套餐", sec_sides: "配菜与饮料",
    note_soups: "可加面条。", note_chow: "配干面与白饭。", note_lo: "软面。",
    note_rice: "配白饭。", note_combo: "配春卷与炒饭。",
    visit_eyebrow: "欢迎光临", visit_title: "营业时间与位置", hours_title: "营业时间",
    hours_fine: "自取与外送时间相同。节假日时间可能有变化。",
    loc_title: "餐厅位置", svc_dine: "堂食", svc_pickup: "自取", svc_delivery: "外送（4 英里内）", directions: "获取路线",
    closed: "休息", day_mon: "周一", day_tue: "周二", day_wed: "周三", day_thu: "周四", day_fri: "周五", day_sat: "周六", day_sun: "周日",
    find_eyebrow: "找到我们", find_title: "餐厅位置",
    deals_title: "优惠券与特价", deals_p: "下单前请查看最新优惠券，自取或外送都能省钱。", deals_btn: "查看优惠券",
    cat_eyebrow: "团体与活动", cat_title: "人数较多？",
    cat_p: "家庭聚餐、办公午餐或派对？请致电 (859) 266-0538，来店前提前沟通大额订单。",
    gal_eyebrow: "图集", gal_title: "店内一瞥", tile1: "菜品照片", tile2: "开放式厨房", tile3: "用餐区", tile4: "我们的团队",
    faq_eyebrow: "常见问题", faq_title: "常见问题解答",
    q1: "提供外送吗？", a1: "提供外送。4 英里范围内收取 $3 外送费，最低消费 $15。也可以自取。",
    q2: "需要多长时间？", a2: "自取约 20 分钟，外送约 45 分钟。高峰期时间可能延长。",
    q3: "如何付款？", a3: "付款在我们安全的网上点餐页面完成。税费在付款时加收。",
    q4: "可以备注辣度或过敏信息吗？", a4: "可以。请在下单时的特殊要求中注明，或致电告知。点餐前请告诉我们任何过敏情况。",
    q5: "节假日营业时间会有变化吗？", a5: "有时会有变化。请查看本页营业时间，或来店前致电确认。",
    con_eyebrow: "联系我们", con_title: "准备好点餐了吗？", con_p: "可在网上下单自取或外送，也可以直接致电我们。",
    con_order: "网上点餐", con_call: "致电 (859) 266-0538",
    band_title: "饿了？我们正在现场烹饪。", band_p: "自取或外送，从锅直送到您家门口。", band_btn: "开始点餐",
    cart_title: "您的订单", cart_empty: "购物车是空的，请从菜单中添加菜品。",
    cart_plus: "有两种份量的菜品请在此选择大小，最终价格以餐厅确认为准。",
    each: "{p} / 份", remove_one: "减少一份", add_one: "增加一份", add_label: "将{n}加入订单",
    checkout: "结账", subtotal: "小计", delivery_fee: "外送费", est_total: "预计总价（不含税）",
    how: "取餐方式", pickup_opt: "自取（约 20 分钟）", delivery_opt: "外送（约 45 分钟）",
    f_name: "姓名", f_phone: "电话", f_addr: "外送地址", f_when: "取餐时间", f_notes: "特殊要求（选填）",
    when_asap: "尽快", when_30: "30 分钟后", when_60: "1 小时后",
    pay_note: "付款在餐厅安全的网上点餐页面完成。本页面不收集银行卡信息。税费在付款时加收。",
    continue_pay: "继续付款", summary_ready: "订单摘要已生成", open_pay: "打开点餐页面付款",
    copied: "已复制到剪贴板。请打开点餐页面，粘贴或重新输入这些菜品，并在那里付款。",
    copy_manual: "请复制下方摘要，然后打开点餐页面付款。",
    err_name: "请输入姓名。", err_phone: "请输入有效的电话号码。", err_addr: "请输入外送地址。",
    err_min: "外送最低消费为 {min}，还需 {more}，或选择自取。",
    rev_eyebrow: "顾客评价", rev_title: "您的评价很重要", rev_p: "您的反馈帮助我们让每一道菜都保持最佳风味。欢迎阅读其他顾客的评价，或分享您的体验。", rev_google: "在 Google 上阅读或撰写评价", rev_yelp: "在 Yelp 上评价我们", rev_card1_t: "Google 评价", rev_card1_p: "在 Google 地图上查看顾客评价，分享您的用餐体验。", rev_card2_t: "Yelp 评价", rev_card2_p: "在 Yelp 上阅读评价并浏览顾客照片。", rev_card3_t: "直接告诉我们", rev_card3_p: "有任何建议或想法？欢迎致电 (859) 266-0538，我们期待您的反馈。", rev_go: "查看更多 →", rev_go2: "联系我们 →",
    zod_eyebrow: "生肖", zod_title: "马年大吉", zod_p: "2026 年是丙午马年。 2027 年农历新年开启羊年。",
    tip_eyebrow: "小费", tip_title: "感谢您的小费", tip_p: "选择百分比并输入小计金额，即可查看小费数额。", tip_bill: "小计（不含税）", tip_rec: "推荐", tip_amount: "小费", tip_total: "合计", tip_note: "请在安全的网上点餐页面结账时添加小费。",
    tip_custom: "自定义",
    acc_eyebrow: "我的账户", acc_title: "登录或创建账户", acc_p: "保存您的信息，下单更快捷。", acc_login_t: "老顾客？", acc_login_p: "登录以查看已保存的信息。", acc_login_btn: "登录", acc_new_t: "首次光临？", acc_b1: "保存地址，结账更快", acc_b2: "查看历史订单", acc_b3: "获取专属优惠与优惠券", acc_btn: "创建账户",
    login_eyebrow: "会员登录", login_title: "登录", login_p: "登录以保存您的信息并查看历史订单。", login_note: "将在我们的安全账户页面完成登录。", login_btn: "登录", login_forgot: "忘记密码？",
    rights: "版权所有。", m_call: "致电 (859)\u00a0266\u20110538", m_order: "网上点餐",
  },
  es: {
    nav_about: "Nosotros", nav_menu: "Menú", nav_hours: "Horario y ubicación", nav_contact: "Contacto", f_hours: "Horario",
    cart: "Carrito", order_online: "Pedir en línea", kicker: "Lexington, Kentucky",
    hero_sub: "Cocina china tradicional, preparada al momento en nuestra cocina abierta. Estilo Szechuan, Hunan, Mandarín y Nueva York.",
    hero_order: "Pedido para recoger o entrega", hero_menu: "Ver menú",
    open_now: "Abierto ahora · hasta las {t}", closed_today: "Cerrado hoy · abrimos {d} a las {t}", closed_now: "Cerrado ahora · abrimos a las {t}", closed_next: "Cerrado ahora · abrimos {d} a las {t}", combo: "Combo", size: "Tamaño", size_pt: "Pinta", size_qt: "Cuarto", size_sm: "Chico", size_lg: "Grande",
    about_eyebrow: "Nuestra historia", about_title: "Comida fresca, preparada al momento",
    about_p1: "Bienvenido a Golden Wok, un restaurante chino tradicional en Lexington. Cada plato se prepara al momento en nuestra cocina abierta e impecable, con los ingredientes más frescos y de mejor calidad.",
    about_p2: "Conservamos las mejores tradiciones culinarias de siempre y ofrecemos una opción fresca y sabrosa para el paladar más exigente. Siempre descubrirá más de lo que espera.",
    p1_t: "Preparado al momento", p1_p: "Nada espera bajo una lámpara calefactora. Cada plato se prepara cuando lo pide.",
    p2_t: "Cocina abierta", p2_p: "Limpia, impecable y transparente, desde el wok hasta su mesa.",
    p3_t: "Cuatro estilos regionales", p3_p: "Szechuan, Hunan, Mandarín y Nueva York bajo un mismo techo.",
    cu_eyebrow: "Lo que servimos", cu_title: "Nuestras cocinas",
    cu_lead: "Desde el picante intenso de Szechuan hasta las salsas suaves de la cocina mandarina, hay algo para cada paladar.",
    cu1_t: "Szechuan", cu1_p: "Picante intenso con sabor a chile y pimienta.",
    cu2_t: "Hunan", cu2_p: "Platos picantes y sabrosos con un toque ahumado.",
    cu3_t: "Mandarín", cu3_p: "Salsas delicadas y cocina clásica equilibrada.",
    cu4_t: "Estilo Nueva York", cu4_p: "Favoritos: rollitos de primavera, lo mein y agridulce.",
    menu_eyebrow: "Menú", menu_title: "Nuestro menú",
    menu_lead: "Los precios son los del menú en línea. Los platos marcados (+) vienen en dos tamaños; el precio es el del más pequeño. Elija el grande en su carrito. El restaurante confirma el total final.",
    tab_all: "Todo", tab_starters: "Entradas y sopas", tab_rice: "Arroces y fideos", tab_entrees: "Platos fuertes", tab_specialties: "Especialidades del chef", tab_combos: "Combinaciones", tab_sides: "Extras",
    menu_foot: "Recogida: unos 20 minutos. Entrega: unos 45 minutos. Cargo de entrega $3 dentro de 4 millas, pedido mínimo $15.",
    sec_appetizers: "Entradas", sec_soups: "Sopas", sec_fried: "Arroz frito", sec_chow: "Chow mein", sec_lo: "Lo mein", sec_mei: "Chow mei fun", sec_egg: "Egg foo young",
    sec_chicken: "Pollo", sec_pork: "Cerdo", sec_beef: "Res", sec_seafood: "Mariscos", sec_chef: "Especialidades del chef", sec_combo: "Combinados", sec_sides: "Acompañamientos",
    note_soups: "Se pueden pedir con fideos.", note_chow: "Servido con fideos secos y arroz blanco.", note_lo: "Fideos suaves.",
    note_rice: "Servido con arroz blanco.", note_combo: "Servido con rollito de primavera y arroz frito.",
    visit_eyebrow: "Visítenos", visit_title: "Horario y ubicación", hours_title: "Horario",
    hours_fine: "El horario de recogida y entrega es el mismo. Puede cambiar en días festivos.",
    loc_title: "Encuéntranos", svc_dine: "Comer aquí", svc_pickup: "Recogida", svc_delivery: "Entrega (dentro de 4 millas)", directions: "Cómo llegar",
    closed: "Cerrado", day_mon: "Lunes", day_tue: "Martes", day_wed: "Miércoles", day_thu: "Jueves", day_fri: "Viernes", day_sat: "Sábado", day_sun: "Domingo",
    find_eyebrow: "Encuéntranos", find_title: "Nuestra ubicación",
    deals_title: "Cupones y ofertas", deals_p: "Revise nuestros cupones vigentes antes de pedir y ahorre en su próxima recogida o entrega.", deals_btn: "Ver cupones",
    cat_eyebrow: "Grupos y eventos", cat_title: "¿Cocinando para un grupo?",
    cat_p: "¿Planea una cena familiar, un almuerzo de oficina o una fiesta? Llámenos al (859) 266-0538 para organizar pedidos grandes antes de venir.",
    gal_eyebrow: "Galería", gal_title: "Un vistazo al interior", tile1: "Foto de platillo", tile2: "Cocina abierta", tile3: "Comedor", tile4: "Nuestro equipo",
    faq_eyebrow: "Preguntas", faq_title: "Preguntas frecuentes",
    q1: "¿Hacen entregas a domicilio?", a1: "Sí. La entrega cubre un radio de 4 millas con un cargo de $3 y un pedido mínimo de $15. También hay recogida.",
    q2: "¿Cuánto tarda?", a2: "La recogida tarda unos 20 minutos y la entrega unos 45 minutos. Pueden variar en horas pico.",
    q3: "¿Cómo pago?", a3: "El pago se completa en nuestra página segura de pedidos en línea. Los impuestos se añaden al pagar.",
    q4: "¿Puedo pedir un nivel de picante o indicar una alergia?", a4: "Sí. Escríbalo en las instrucciones especiales al pedir, o llámenos. Indique cualquier alergia antes de pedir.",
    q5: "¿El horario cambia en días festivos?", a5: "A veces sí. Revise el horario de esta página o llame antes de visitarnos.",
    con_eyebrow: "Contáctenos", con_title: "¿Listo para pedir?", con_p: "Pida en línea para recoger o entregar, o llámenos directamente.",
    con_order: "Pedir en línea", con_call: "Llamar al (859) 266-0538",
    band_title: "¿Con hambre? Lo cocinamos al momento.", band_p: "Para recoger o entregar, directo del wok a su puerta.", band_btn: "Empezar mi pedido",
    cart_title: "Su pedido", cart_empty: "Su carrito está vacío. Agregue platos del menú.",
    cart_plus: "Elija el tamaño cuando haya opción. El restaurante confirma el total final.",
    each: "{p} c/u", remove_one: "Quitar uno", add_one: "Agregar uno", add_label: "Agregar {n} al pedido",
    checkout: "Pagar", subtotal: "Subtotal", delivery_fee: "Cargo de entrega", est_total: "Total estimado (antes de impuestos)",
    how: "¿Cómo lo prefiere?", pickup_opt: "Recogida (unos 20 min)", delivery_opt: "Entrega (unos 45 min)",
    f_name: "Nombre", f_phone: "Teléfono", f_addr: "Dirección de entrega", f_when: "Cuándo", f_notes: "Instrucciones especiales (opcional)",
    when_asap: "Lo antes posible", when_30: "En 30 minutos", when_60: "En 1 hora",
    pay_note: "El pago se completa en la página segura de pedidos del restaurante. Esta página no recoge datos de tarjetas. Los impuestos se añaden al pagar.",
    continue_pay: "Continuar al pago", summary_ready: "Resumen del pedido listo", open_pay: "Abrir página de pedidos para pagar",
    copied: "Copiado al portapapeles. Abra la página de pedidos, pegue o vuelva a ingresar estos platos y pague allí.",
    copy_manual: "Copie el resumen de abajo y luego abra la página de pedidos para pagar.",
    err_name: "Por favor ingrese su nombre.", err_phone: "Ingrese un número de teléfono válido.", err_addr: "Ingrese una dirección de entrega.",
    err_min: "El pedido mínimo para entrega es {min}. Agregue {more} más o elija recogida.",
    rev_eyebrow: "Reseñas", rev_title: "Cuéntenos cómo le fue", rev_p: "Sus comentarios nos ayudan a mantener cada platillo en su mejor punto. Lea lo que dicen otros o comparta su experiencia.", rev_google: "Leer o escribir reseñas en Google", rev_yelp: "Déjenos una reseña en Yelp", rev_card1_t: "Reseñas en Google", rev_card1_p: "Lea lo que dicen nuestros clientes en Google Maps y comparta su experiencia.", rev_card2_t: "Reseñas en Yelp", rev_card2_p: "Lea opiniones y fotos de nuestros clientes en Yelp.", rev_card3_t: "Dígannos directamente", rev_card3_p: "¿Tiene comentarios o ideas? Llámenos al (859) 266-0538; queremos escucharle.", rev_go: "Ver más →", rev_go2: "Contáctenos →",
    zod_eyebrow: "Zodiaco chino", zod_title: "Año del Caballo", zod_p: "2026 es el Año del Caballo. El Año Nuevo Lunar 2027 da inicio al Año de la Cabra.",
    tip_eyebrow: "Propina", tip_title: "Agradezca a su equipo", tip_p: "Elija un porcentaje e ingrese el subtotal para ver el monto.", tip_bill: "Subtotal (antes de impuestos)", tip_rec: "Recomendado", tip_amount: "Propina", tip_total: "Total", tip_note: "Agregue su propina en nuestra página segura de pedidos al pagar.",
    tip_custom: "Otro",
    acc_eyebrow: "Su cuenta", acc_title: "Inicie sesión o cree una cuenta", acc_p: "Guarde sus datos para pedir más rápido.", acc_login_t: "¿Ya es cliente?", acc_login_p: "Inicie sesión para ver sus datos guardados.", acc_login_btn: "Iniciar sesión", acc_new_t: "¿Primera vez aquí?", acc_b1: "Guarde sus direcciones para pagar más rápido", acc_b2: "Vea sus pedidos anteriores", acc_b3: "Reciba ofertas y cupones exclusivos", acc_btn: "Crear cuenta",
    login_eyebrow: "Inicio de sesión", login_title: "Iniciar sesión", login_p: "Inicie sesión para guardar sus datos y ver pedidos anteriores.", login_note: "Iniciará sesión de forma segura en nuestra página de cuenta.", login_btn: "Iniciar sesión", login_forgot: "¿Olvidó su contraseña?",
    rights: "Todos los derechos reservados.", m_call: "Llamar al (859)\u00a0266\u20110538", m_order: "Pedir en línea",
  },
  fr: {
    nav_about: "À propos", nav_menu: "Menu", nav_hours: "Horaires et adresse", nav_contact: "Contact", f_hours: "Horaires",
    cart: "Panier", order_online: "Commander en ligne", kicker: "Lexington, Kentucky",
    hero_sub: "Cuisine chinoise traditionnelle, préparée à la commande dans notre cuisine ouverte. Styles Szechuan, Hunan, Mandarin et new-yorkais.",
    hero_order: "Commander à emporter ou en livraison", hero_menu: "Voir le menu",
    open_now: "Ouvert maintenant · jusqu'à {t}", closed_today: "Fermé aujourd'hui · ouverture {d} à {t}", closed_now: "Fermé maintenant · ouverture à {t}", closed_next: "Fermé maintenant · ouverture {d} à {t}", combo: "Menu", size: "Taille", size_pt: "Pinte", size_qt: "Quart", size_sm: "Petit", size_lg: "Grand",
    about_eyebrow: "Notre histoire", about_title: "Des plats frais, préparés à la commande",
    about_p1: "Bienvenue chez Golden Wok, un restaurant chinois traditionnel à Lexington. Chaque plat est préparé à la commande dans notre cuisine ouverte et impeccable, avec des ingrédients des meilleures qualités et les plus frais.",
    about_p2: "Nous perpétuons les meilleures traditions culinaires ancestrales et proposons une alternative fraîche et savoureuse pour les gourmets d'aujourd'hui. Vous découvrirez toujours plus que vous n'espériez.",
    p1_t: "Préparé à la commande", p1_p: "Rien ne reste sous une lampe chauffante. Chaque assiette est préparée quand vous la commandez.",
    p2_t: "Cuisine ouverte", p2_p: "Propre, impeccable et transparente, du wok à votre table.",
    p3_t: "Quatre styles régionaux", p3_p: "Szechuan, Hunan, Mandarin et new-yorkais sous un même toit.",
    cu_eyebrow: "Ce que nous servons", cu_title: "Nos cuisines",
    cu_lead: "Du piquant audacieux du Szechuan aux sauces douces de la cuisine mandarine, il y en a pour tous les goûts.",
    cu1_t: "Szechuan", cu1_p: "Épices audacieuses et saveurs relevées au piment.",
    cu2_t: "Hunan", cu2_p: "Plats épicés et savoureux, avec une touche fumée.",
    cu3_t: "Mandarin", cu3_p: "Sauces délicates et cuisine classique équilibrée.",
    cu4_t: "Style new-yorkais", cu4_p: "Les favoris : rouleaux de printemps, lo mein et aigre-doux.",
    menu_eyebrow: "Menu", menu_title: "Notre menu",
    menu_lead: "Les prix sont ceux de notre menu en ligne. Les plats marqués (+) existent en deux tailles ; le prix indiqué est celui de la plus petite. Choisissez la grande dans votre panier. Le restaurant confirme le total final.",
    tab_all: "Tout", tab_starters: "Entrées et soupes", tab_rice: "Riz et nouilles", tab_entrees: "Plats principaux", tab_specialties: "Spécialités du chef", tab_combos: "Combinaisons", tab_sides: "Extras",
    menu_foot: "À emporter : environ 20 minutes. Livraison : environ 45 minutes. Frais de livraison 3 $ dans un rayon de 4 milles, commande minimum 15 $.",
    sec_appetizers: "Entrées", sec_soups: "Soupes", sec_fried: "Riz frit", sec_chow: "Chow mein", sec_lo: "Lo mein", sec_mei: "Mei fun sauté", sec_egg: "Omelette foo young",
    sec_chicken: "Poulet", sec_pork: "Porc", sec_beef: "Bœuf", sec_seafood: "Fruits de mer", sec_chef: "Spécialités du chef", sec_combo: "Plats combinés", sec_sides: "Accompagnements",
    note_soups: "Servies avec des nouilles sur demande.", note_chow: "Servi avec des nouilles sèches et du riz blanc.", note_lo: "Nouilles molles.",
    note_rice: "Servi avec du riz blanc.", note_combo: "Servi avec un rouleau de printemps et du riz frit.",
    visit_eyebrow: "Visitez-nous", visit_title: "Horaires et adresse", hours_title: "Horaires",
    hours_fine: "Les horaires pour la commande à emporter et la livraison sont identiques. Ils peuvent changer les jours fériés.",
    loc_title: "Nous trouver", svc_dine: "Sur place", svc_pickup: "À emporter", svc_delivery: "Livraison (dans un rayon de 4 milles)", directions: "Itinéraire",
    closed: "Fermé", day_mon: "Lundi", day_tue: "Mardi", day_wed: "Mercredi", day_thu: "Jeudi", day_fri: "Vendredi", day_sat: "Samedi", day_sun: "Dimanche",
    find_eyebrow: "Nous trouver", find_title: "Notre adresse",
    deals_title: "Coupons et promotions", deals_p: "Consultez nos coupons en cours avant de commander et économisez sur votre prochaine commande.", deals_btn: "Voir les coupons",
    cat_eyebrow: "Groupes et événements", cat_title: "Vous nourrissez une foule ?",
    cat_p: "Dîner de famille, déjeuner de bureau ou fête ? Appelez-nous au (859) 266-0538 pour organiser les grosses commandes avant de venir.",
    gal_eyebrow: "Galerie", gal_title: "Un aperçu de l'intérieur", tile1: "Photo de plat", tile2: "Cuisine ouverte", tile3: "Salle à manger", tile4: "Notre équipe",
    faq_eyebrow: "Questions", faq_title: "Questions fréquentes",
    q1: "Livrez-vous ?", a1: "Oui. La livraison est disponible dans un rayon de 4 milles, avec des frais de 3 $ et une commande minimum de 15 $. Le retrait à emporter est aussi possible.",
    q2: "Combien de temps cela prend-il ?", a2: "Le retrait prend environ 20 minutes et la livraison environ 45 minutes. Les délais peuvent varier aux heures de pointe.",
    q3: "Comment payer ?", a3: "Le paiement se fait sur notre page de commande en ligne sécurisée. Les taxes sont ajoutées au paiement.",
    q4: "Puis-je demander un niveau d'épice ou signaler une allergie ?", a4: "Oui. Indiquez-le dans les instructions spéciales lors de la commande, ou appelez-nous. Signalez toute allergie avant de commander.",
    q5: "Vos horaires changent-ils les jours fériés ?", a5: "Parfois. Consultez les horaires sur cette page ou appelez avant de venir.",
    con_eyebrow: "Contactez-nous", con_title: "Prêt à commander ?", con_p: "Commandez en ligne pour emporter ou pour la livraison, ou appelez-nous directement.",
    con_order: "Commander en ligne", con_call: "Appeler le (859) 266-0538",
    band_title: "Vous avez faim ? Nous cuisinons frais.", band_p: "À emporter ou en livraison, directement du wok à votre porte.", band_btn: "Commencer ma commande",
    cart_title: "Votre commande", cart_empty: "Votre panier est vide. Ajoutez des plats depuis le menu.",
    cart_plus: "Choisissez la taille lorsqu'elle est proposée. Le restaurant confirme le total final.",
    each: "{p} chacun", remove_one: "Retirer un", add_one: "Ajouter un", add_label: "Ajouter {n} à la commande",
    checkout: "Paiement", subtotal: "Sous-total", delivery_fee: "Frais de livraison", est_total: "Total estimé (avant taxes)",
    how: "Comment le souhaitez-vous ?", pickup_opt: "À emporter (environ 20 min)", delivery_opt: "Livraison (environ 45 min)",
    f_name: "Nom", f_phone: "Téléphone", f_addr: "Adresse de livraison", f_when: "Quand", f_notes: "Instructions spéciales (facultatif)",
    when_asap: "Dès que possible", when_30: "Dans 30 minutes", when_60: "Dans 1 heure",
    pay_note: "Le paiement se fait sur la page de commande sécurisée du restaurant. Cette page ne recueille pas de données de carte. Les taxes sont ajoutées au paiement.",
    continue_pay: "Continuer vers le paiement", summary_ready: "Résumé de la commande prêt", open_pay: "Ouvrir la page de commande pour payer",
    copied: "Copié dans le presse-papiers. Ouvrez la page de commande, collez ou ressaisissez ces plats, puis payez là-bas.",
    copy_manual: "Copiez le résumé ci-dessous, puis ouvrez la page de commande pour payer.",
    err_name: "Veuillez saisir votre nom.", err_phone: "Veuillez saisir un numéro de téléphone valide.", err_addr: "Veuillez saisir une adresse de livraison.",
    err_min: "Le minimum pour la livraison est {min}. Ajoutez {more} de plus, ou choisissez le retrait.",
    rev_eyebrow: "Avis", rev_title: "Dites-nous comment nous avons fait", rev_p: "Vos commentaires nous aident à garder chaque plat à son meilleur. Lisez ce que disent les autres ou partagez votre expérience.", rev_google: "Lire ou écrire des avis sur Google", rev_yelp: "Donnez-nous un avis sur Yelp", rev_card1_t: "Avis Google", rev_card1_p: "Lisez ce que disent nos clients sur Google Maps et partagez votre expérience.", rev_card2_t: "Avis Yelp", rev_card2_p: "Lisez les avis et parcourez les photos de nos clients sur Yelp.", rev_card3_t: "Dites-le-nous directement", rev_card3_p: "Une remarque ou une idée ? Appelez-nous au (859) 266-0538, nous vous écoutons.", rev_go: "En savoir plus →", rev_go2: "Contactez-nous →",
    zod_eyebrow: "Zodiaque chinois", zod_title: "Année du Cheval", zod_p: "2026 est l'Année du Cheval. Le Nouvel An lunaire 2027 ouvre l'Année de la Chèvre.",
    tip_eyebrow: "Pourboire", tip_title: "Remerciez votre équipe", tip_p: "Choisissez un pourcentage et saisissez le sous-total pour voir le montant.", tip_bill: "Sous-total (avant taxes)", tip_rec: "Recommandé", tip_amount: "Pourboire", tip_total: "Total", tip_note: "Ajoutez votre pourboire sur notre page de commande sécurisée lors du paiement.",
    tip_custom: "Autre",
    acc_eyebrow: "Votre compte", acc_title: "Connectez-vous ou créez un compte", acc_p: "Enregistrez vos informations pour commander plus vite.", acc_login_t: "Déjà client ?", acc_login_p: "Connectez-vous pour voir vos informations enregistrées.", acc_login_btn: "Se connecter", acc_new_t: "Première visite ?", acc_b1: "Enregistrez vos adresses pour payer plus vite", acc_b2: "Consultez vos commandes passées", acc_b3: "Recevez des offres et coupons exclusifs", acc_btn: "Créer un compte",
    login_eyebrow: "Connexion membre", login_title: "Connexion", login_p: "Connectez-vous pour enregistrer vos informations et voir vos commandes passées.", login_note: "Vous vous connecterez de façon sécurisée sur notre page de compte.", login_btn: "Se connecter", login_forgot: "Mot de passe oublié ?",
    rights: "Tous droits réservés.", m_call: "Appeler le (859)\u00a0266\u20110538", m_order: "Commander en ligne",
  }
};

// More phrases, one per line: [English, Chinese, Spanish, French]
const MORE_TEXT = {
  tomorrow: ["tomorrow", "明天", "mañana", "demain"],
  days_short: ["Mon Tue Wed Thu Fri Sat Sun", "周一 周二 周三 周四 周五 周六 周日", "Lun Mar Mié Jue Vie Sáb Dom", "Lun Mar Mer Jeu Ven Sam Dim"],
  closed_days: ["Closed\u00a0{d}", "{d}休息", "{d} cerrado", "Fermé {d}"],
  hours_call: ["Call (859) 266-0538 for our hours", "营业时间请致电 (859) 266-0538", "Llame al (859) 266-0538 para saber el horario", "Appelez le (859) 266-0538 pour nos horaires"],
  nav_links: ["Page links and language", "页面导航与语言", "Enlaces e idioma", "Liens et langue"],
  home_fav: ["Guest favorites", "人气菜品", "Los favoritos", "Les favoris"],
  home_fav_p: ["Four dishes guests come back for. Add one now, or see everything we cook.", "四道让客人一再光顾的菜。现在就加入购物车，或查看完整菜单。", "Cuatro platos por los que los clientes vuelven. Agregue uno ahora o vea todo el menú.", "Quatre plats pour lesquels on revient. Ajoutez-en un maintenant ou voyez tout le menu."],
  add_cart: ["Add to cart", "加入购物车", "Agregar al carrito", "Ajouter au panier"],
  all_dishes: ["See all {n} dishes", "查看全部 {n} 道菜", "Ver los {n} platos", "Voir les {n} plats"],
  come_title: ["Come see us", "欢迎光临", "Visítenos", "Venez nous voir"],
  today_hours: ["Today: {h}", "今天：{h}", "Hoy: {h}", "Aujourd'hui : {h}"],
  all_hours: ["See all hours", "查看全部营业时间", "Ver todo el horario", "Voir tous les horaires"],
  call_us: ["Call us", "致电我们", "Llámenos", "Appelez-nous"],
  ask_t: ["Ask a question", "在线咨询", "Haga una pregunta", "Posez une question"],
  find_hint: ["Search the menu", "搜索菜单", "Buscar en el menú", "Chercher dans le menu"],
  find_clear: ["Clear the search", "清除搜索", "Borrar la búsqueda", "Effacer la recherche"],
  find_count: ["Dishes found: {n}", "找到 {n} 道菜", "Platos encontrados: {n}", "Plats trouvés : {n}"],
  find_none: ["No dish matches “{q}”. Try another word, or call us and ask.", "没有找到“{q}”。请换个词试试，或致电咨询。", "Ningún plato coincide con «{q}». Pruebe otra palabra o llámenos.", "Aucun plat ne correspond à « {q} ». Essayez un autre mot ou appelez-nous."],
  nav_order: ["Order", "点餐", "Pedir", "Commander"],
  close: ["Close", "关闭", "Cerrar", "Fermer"],
  trust_1: ["Made fresh when you order it", "下单后现做", "Hecho al momento de pedir", "Préparé à la commande"],
  trust_2: ["Watch the wok from the counter", "在柜台就能看到炒锅", "Vea el wok desde el mostrador", "Regardez le wok depuis le comptoir"],
  trust_3_t: ["Pickup ~20 min", "自取约 20 分钟", "Recoger ~20 min", "À emporter ~20 min"],
  trust_3: ["Delivery about 45 minutes", "外送约 45 分钟", "Entrega en unos 45 minutos", "Livraison en 45 minutes environ"],
  lny_until: ["days until Lunar New Year {y}", "天后迎来 {y} 年农历新年", "días para el Año Nuevo Lunar {y}", "jours avant le Nouvel An lunaire {y}"],
  lny_today: ["Happy Lunar New Year!", "新年快乐！", "¡Feliz Año Nuevo Lunar!", "Bonne année lunaire !"],
  lny_year: ["{date} · Year of the {a}", "{date} · {a}年", "{date} · Año: {a}", "{date} · Année : {a}"],
  cookie_tap: ["Tap to crack", "点击掰开", "Toque para abrir", "Touchez pour casser"],
  cookie_label: ["Crack a fortune cookie", "掰开幸运饼干", "Abrir una galleta de la fortuna", "Casser un biscuit chinois"],
  go_about: ["Continue to About →", "继续：关于我们 →", "Continuar a Nosotros →", "Continuer vers À propos →"],
  go_menu: ["Continue to Menu →", "继续：菜单 →", "Continuar al Menú →", "Continuer vers le Menu →"],
  go_visit: ["Continue to Visit →", "继续：营业时间与地址 →", "Continuar a Horario y ubicación →", "Continuer vers Horaires et adresse →"],
  go_order: ["Continue to Order →", "继续：点餐 →", "Continuar a Pedir →", "Continuer vers Commander →"],
  go_home: ["Back to Home →", "返回首页 →", "Volver al inicio →", "Retour à l'accueil →"],
  fav_title: ["Start here", "从这里开始", "Empiece aquí", "Commencez ici"],
  fav_lead: ["A few dishes guests come back for. Tap one to choose a size and add it to your cart.", "几道让客人一再光顾的菜。点击即可选择份量并加入购物车。", "Algunos platos por los que los clientes vuelven. Toque uno para elegir el tamaño y agregarlo al carrito.", "Quelques plats pour lesquels on revient. Touchez-en un pour choisir la taille et l'ajouter au panier."],
  fav_badge: ["Popular", "人气", "Popular", "Populaire"],
  fav_from: ["from", "起价", "desde", "dès"],
  fav_1: ["Crispy chicken in a bright, tangy sauce.", "外酥鸡块，裹上酸甜开胃的酱汁。", "Pollo crujiente en una salsa viva y agridulce.", "Poulet croustillant dans une sauce vive et acidulée."],
  fav_2: ["Crispy chicken with a lightly sweet, spicy glaze.", "外酥鸡块，裹上微甜带辣的酱汁。", "Pollo crujiente con un glaseado ligeramente dulce y picante.", "Poulet croustillant, glaçage légèrement sucré et épicé."],
  fav_3: ["Peanuts, chili and a little heat, stir-fried.", "花生与辣椒同炒，微微带辣。", "Salteado con cacahuates, chile y un toque picante.", "Sauté aux arachides et au piment, légèrement relevé."],
  fav_4: ["A satisfying favorite for the whole table.", "满足全桌人的人气之选。", "Un favorito que satisface a toda la mesa.", "Un favori généreux pour toute la table."],
  how_title: ["Order in three steps", "三步完成点餐", "Pida en tres pasos", "Commandez en trois étapes"],
  how_1_t: ["Pick your dishes", "挑选菜品", "Elija sus platos", "Choisissez vos plats"],
  how_1: ["Browse the menu and tap + to add each item to your order.", "浏览菜单，点击 + 将菜品加入订单。", "Explore el menú y toque + para agregar cada plato.", "Parcourez le menu et touchez + pour ajouter chaque plat."],
  how_2_t: ["Choose pickup or delivery", "选择自取或外送", "Elija recoger o entrega", "À emporter ou en livraison"],
  how_2: ["Pickup takes about 20 minutes. Delivery takes about 45 minutes.", "自取约 20 分钟，外送约 45 分钟。", "Recoger toma unos 20 minutos. La entrega, unos 45.", "Environ 20 minutes à emporter, 45 en livraison."],
  how_3_t: ["Pay securely", "安全付款", "Pague con seguridad", "Payez en toute sécurité"],
  how_3: ["Finish on our secure online ordering page. Tax is added at payment.", "在安全的网上点餐页面完成下单，税费在付款时加收。", "Termine en nuestra página segura de pedidos. Los impuestos se añaden al pagar.", "Terminez sur notre page de commande sécurisée. Les taxes s'ajoutent au paiement."],
  pay_title: ["Payment", "付款方式", "Pago", "Paiement"],
  pay_online: ["Pay online", "网上付款", "Pagar en línea", "Payer en ligne"],
  pay_online_p: ["Secure card checkout", "安全的银行卡付款", "Pago seguro con tarjeta", "Paiement sécurisé par carte"],
  pay_person: ["Pay at pickup or delivery", "取餐或送达时付款", "Pagar al recoger o recibir", "Payer au retrait ou à la livraison"],
  pay_person_p: ["Card or cash", "刷卡或现金", "Tarjeta o efectivo", "Carte ou espèces"],
  chat_btn: ["Ask Golden Wok", "咨询 Golden Wok", "Pregunte a Golden Wok", "Demandez à Golden Wok"],
  chat_title: ["Golden Wok Assistant", "Golden Wok 助手", "Asistente de Golden Wok", "Assistant Golden Wok"],
  chat_hint: ["Ask about our menu, hours or delivery", "咨询菜单、营业时间或外送", "Pregunte por el menú, horario o entrega", "Menu, horaires ou livraison ?"],
  chat_send: ["Send", "发送", "Enviar", "Envoyer"],
  chat_hi: ["Hi! Ask me about our menu, hours, delivery, or how to order. For anything else, call (859) 266-0538.", "您好！欢迎咨询菜单、营业时间、外送或点餐方式。其他问题请致电 (859) 266-0538。", "¡Hola! Pregunte por el menú, el horario, la entrega o cómo pedir. Para lo demás, llame al (859) 266-0538.", "Bonjour ! Posez vos questions sur le menu, les horaires, la livraison ou la commande. Sinon, appelez le (859) 266-0538."],
  chat_no_answer: ["Sorry, I could not answer that. Please call (859) 266-0538.", "抱歉，我无法回答这个问题。请致电 (859) 266-0538。", "Lo siento, no pude responder. Llame al (859) 266-0538.", "Désolé, je n'ai pas pu répondre. Appelez le (859) 266-0538."],
  chat_down: ["Sorry, the assistant is unavailable right now. Please call (859) 266-0538.", "抱歉，助手暂时无法使用。请致电 (859) 266-0538。", "Lo siento, el asistente no está disponible. Llame al (859) 266-0538.", "Désolé, l'assistant est indisponible. Appelez le (859) 266-0538."],
  today: ["Today", "今天", "Hoy", "Aujourd'hui"],
  when_about: ["about {t}", "约 {t}", "aprox. {t}", "vers {t}"],
  when_ok: ["The restaurant confirms the time.", "时间以餐厅确认为准。", "El restaurante confirma la hora.", "Le restaurant confirme l'heure."],
  when_before: ["We are not open yet, so these times are for later today. The restaurant confirms the time.", "现在还未营业，以下是今天稍后的时间，以餐厅确认为准。", "Todavía no hemos abierto, así que estas horas son para más tarde hoy. El restaurante confirma la hora.", "Nous ne sommes pas encore ouverts : ces heures sont pour plus tard aujourd'hui. Le restaurant confirme l'heure."],
  shut_closed: ["{s}. We only take orders for the same day, so please come back then.", "{s}。我们只接受当天的订单，请届时再来下单。", "{s}. Solo tomamos pedidos para el mismo día. Vuelva entonces, por favor.", "{s}. Nous ne prenons que les commandes du jour même. Revenez à ce moment-là."],
  shut_late: ["It is too close to closing time to order for today. We only take orders for the same day.", "今天即将打烊，已来不及下单。我们只接受当天的订单。", "Falta muy poco para cerrar y ya no se puede pedir para hoy. Solo tomamos pedidos para el mismo día.", "Il est trop tard pour commander aujourd'hui. Nous ne prenons que les commandes du jour même."],
  shut_delivery: ["It is too late for delivery today. You can still choose pickup.", "今天已来不及外送，仍可选择自取。", "Ya es tarde para la entrega de hoy. Todavía puede elegir recoger.", "Il est trop tard pour une livraison aujourd'hui. Le retrait est encore possible."],
  err_time: ["That time has just passed. Please check the new one.", "该时间刚刚已过，请查看新的时间。", "Esa hora acaba de pasar. Revise la nueva.", "Cette heure vient de passer. Vérifiez la nouvelle."],
  min_more: ["Add {more} more for delivery", "再加 {more} 即可外送", "Agregue {more} más para la entrega", "Encore {more} pour la livraison"],
  min_ok: ["Enough for delivery ({fee})", "已满足外送条件（外送费 {fee}）", "Suficiente para la entrega ({fee})", "Suffisant pour la livraison ({fee})"],
  extras_t: ["Add a little extra?", "再加一点？", "¿Algo más?", "Un petit plus ?"],
  again_t: ["Same as last time?", "和上次一样？", "¿Lo mismo que la última vez?", "Comme la dernière fois ?"],
  again_add: ["Add it all", "全部加入", "Agregar todo", "Tout ajouter"],
  and_more: ["and {n} more", "另外 {n} 样", "y {n} más", "et {n} de plus"],
  change: ["Change", "修改", "Cambiar", "Modifier"],
  dish_see: ["See it on the menu", "在菜单中查看", "Ver en el menú", "Voir au menu"],
  dish_note: ["Illustration, not a photo", "插图，非实物照片", "Ilustración, no es una foto", "Illustration, pas une photo"],
  dish_alone: ["On its own", "单点", "Solo", "Seul"],
  dish_combo: ["Combination platter", "套餐", "Combinado", "Plat combiné"],
  added: ["{n} added to your cart", "{n} 已加入购物车", "{n} en su carrito", "{n} ajouté au panier"],
  undo: ["Undo", "撤销", "Deshacer", "Annuler"],
  view_cart: ["View cart", "查看购物车", "Ver carrito", "Voir le panier"],
  ready_now: ["Order now and pick it up about {t}", "现在下单，约 {t} 可取", "Pida ahora y recójalo hacia las {t}", "Commandez maintenant, prêt vers {t}"],
  ready_first: ["First pickup today at {t}", "今天最早 {t} 可取", "Primera recogida hoy a las {t}", "Premier retrait aujourd'hui à {t}"],
  kit_t: ["Straight from the wok", "出锅就上桌", "Directo del wok", "Tout droit du wok"],
  kit_p: ["Every dish is cooked to order in our open kitchen. Come and watch the wok at work.", "每道菜都在开放式厨房现点现做，欢迎来看大厨颠锅。", "Cada plato se cocina al momento en nuestra cocina abierta. Venga a ver el wok en acción.", "Chaque plat est préparé à la commande dans notre cuisine ouverte. Venez voir le wok à l'œuvre."],
  kit_toss: ["Toss the wok", "颠一下锅", "Saltear el wok", "Faire sauter le wok"],
  zod_years: ["Years: ", "年份：", "Años: ", "Années : "]
};
Object.keys(MORE_TEXT).forEach(key => ["en", "zh", "es", "fr"].forEach((lang, i) => { I18N[lang][key] = MORE_TEXT[key][i]; }));

const NAME_FR = {
  "Vegetable Egg Roll (each)": "Rouleau de printemps végétarien (l'unité)",
  "Pork Egg Roll (each)": "Rouleau de printemps au porc (l'unité)",
  "Crispy Spring Roll (2)": "Rouleau de printemps croustillant (2)",
  "Barbecue Spare Ribs": "Travers de porc barbecue",
  "Fried Wonton (10)": "Wontons frits (10)",
  "Fried Dumplings (8)": "Raviolis frits (8)",
  "Steamed Dumplings (8)": "Raviolis vapeur (8)",
  "Sweet Donuts (10)": "Beignets sucrés (10)",
  "Satay Beef (2)": "Brochettes de bœuf satay (2)",
  "Shrimp Toast (4)": "Toast aux crevettes (4)",
  "Boneless Spareribs": "Travers de porc désossés",
  "Chicken Wings (8)": "Ailes de poulet (8)",
  "PuPu Platter (for two)": "Plateau PuPu (pour deux)",
  "Spring roll, spare ribs, chicken wing, sweet & sour shrimp, shrimp toast, beef teriyaki.": "Rouleau de printemps, travers de porc, aile de poulet, crevettes aigre-douces, toast aux crevettes, bœuf teriyaki.",
  "Crab Rangoon (8)": "Rangoon au crabe (8)",
  "Chicken on a Stick (3)": "Brochettes de poulet (3)",
  "Wonton Soup": "Soupe wonton",
  "Egg Drop Soup": "Soupe aux œufs",
  "Wonton Egg Drop Soup": "Soupe wonton aux œufs",
  "Chicken Noodle Soup": "Soupe de nouilles au poulet",
  "Chicken Rice Soup": "Soupe de riz au poulet",
  "Seafood Soup": "Soupe aux fruits de mer",
  "Hot & Sour Soup": "Soupe piquante aigre",
  "House Special Soup": "Soupe spéciale de la maison",
  "Vegetable & Tofu Soup": "Soupe de légumes et tofu",
  "Plain Fried Rice": "Riz frit nature",
  "Vegetable Fried Rice": "Riz frit aux légumes",
  "Chicken Fried Rice": "Riz frit au poulet",
  "Roast Pork Fried Rice": "Riz frit au porc rôti",
  "Beef Fried Rice": "Riz frit au bœuf",
  "Fresh Shrimp Fried Rice": "Riz frit aux crevettes fraîches",
  "House Special Fried Rice": "Riz frit spécial de la maison",
  "Chicken Chow Mein": "Chow mein au poulet",
  "Roast Pork Chow Mein": "Chow mein au porc rôti",
  "Vegetable Chow Mein (no meat)": "Chow mein aux légumes (sans viande)",
  "Shrimp Chow Mein": "Chow mein aux crevettes",
  "Beef Chow Mein": "Chow mein au bœuf",
  "House Chow Mein": "Chow mein spécial de la maison",
  "Vegetable Lo Mein": "Lo mein aux légumes",
  "Chicken Lo Mein": "Lo mein au poulet",
  "Roast Pork Lo Mein": "Lo mein au porc rôti",
  "Shrimp Lo Mein": "Lo mein aux crevettes",
  "Beef Lo Mein": "Lo mein au bœuf",
  "House Lo Mein": "Lo mein spécial de la maison",
  "Chicken Mei Fun": "Mei fun au poulet",
  "Pork Mei Fun": "Mei fun au porc",
  "Shrimp Mei Fun": "Mei fun aux crevettes",
  "Beef Mei Fun": "Mei fun au bœuf",
  "Singapore Style Mei Fun": "Mei fun style Singapour",
  "Vegetable Egg Foo Young": "Omelette foo young aux légumes",
  "Chicken Egg Foo Young": "Omelette foo young au poulet",
  "Roast Pork Egg Foo Young": "Omelette foo young au porc rôti",
  "Shrimp Egg Foo Young": "Omelette foo young aux crevettes",
  "Beef Egg Foo Young": "Omelette foo young au bœuf",
  "House Egg Foo Young": "Omelette foo young spéciale",
  "Curry Chicken": "Poulet au curry",
  "Moo Goo Gai Pan": "Poulet aux champignons (moo goo gai pan)",
  "Chicken with Broccoli": "Poulet au brocoli",
  "Chicken with Snow Peas": "Poulet aux pois mange-tout",
  "Chicken with Almonds": "Poulet aux amandes",
  "Chicken with Cashew Nuts": "Poulet aux noix de cajou",
  "Chicken with Mixed Vegetables": "Poulet aux légumes mélangés",
  "Sweet & Sour Chicken": "Poulet aigre-doux",
  "Moo Shu Chicken": "Poulet moo shu",
  "Honey Chicken": "Poulet au miel",
  "Roast Pork with Chinese Vegetables": "Porc rôti aux légumes chinois",
  "Roast Pork with Mushrooms": "Porc rôti aux champignons",
  "Roast Pork with Snow Peas": "Porc rôti aux pois mange-tout",
  "Roast Pork with Broccoli": "Porc rôti au brocoli",
  "Roast Pork with Mixed Vegetables": "Porc rôti aux légumes mélangés",
  "Sweet & Sour Pork": "Porc aigre-doux",
  "Moo Shu Pork": "Porc moo shu",
  "Pepper Steak with Onion": "Steak au poivre et oignon",
  "Beef with Chinese Vegetables": "Bœuf aux légumes chinois",
  "Beef with Oyster Sauce": "Bœuf à la sauce d'huître",
  "Beef with Mushrooms": "Bœuf aux champignons",
  "Beef with Curry Sauce": "Bœuf au curry",
  "Beef with Broccoli": "Bœuf au brocoli",
  "Beef with Snow Peas": "Bœuf aux pois mange-tout",
  "Beef with Mixed Vegetables": "Bœuf aux légumes mélangés",
  "Shrimp with Lobster Sauce": "Crevettes sauce homard",
  "Shrimp with Chinese Vegetables": "Crevettes aux légumes chinois",
  "Shrimp with Broccoli": "Crevettes au brocoli",
  "Shrimp with Curry Sauce": "Crevettes au curry",
  "Shrimp with Black Bean Sauce": "Crevettes sauce aux haricots noirs",
  "Shrimp with Almonds": "Crevettes aux amandes",
  "Shrimp with Snow Peas": "Crevettes aux pois mange-tout",
  "Shrimp with Cashew Nuts": "Crevettes aux noix de cajou",
  "Shrimp with Mixed Vegetables": "Crevettes aux légumes mélangés",
  "Scallop with Broccoli": "Pétoncles au brocoli",
  "Scallop with Mixed Vegetables": "Pétoncles aux légumes mélangés",
  "Sweet & Sour Shrimp": "Crevettes aigre-douces",
  "General Tso's Chicken": "Poulet général Tso",
  "Crispy golden tender chicken served in a mildly seasoned sauce with broccoli.": "Morceaux de poulet croustillants et dorés, nappés d'une sauce légèrement épicée, avec du brocoli.",
  "Orange Flavored Chicken": "Poulet à l'orange",
  "Crispy chunk of chicken, delicately sauteed, seasoned with imported orange peels with broccoli": "Morceaux de poulet croustillants, sautés délicatement, relevés d'écorces d'orange importées et de brocoli.",
  "Sesame Chicken": "Poulet au sésame",
  "Crispy golden tender chicken served in a mildly seasoned sauce with broccoli and sesame.": "Poulet croustillant et doré, nappé d'une sauce légèrement épicée, avec brocoli et sésame.",
  "Happy Family": "Famille heureuse",
  "Scallop, beef, chicken, roast pork, shrimp and veg.": "Pétoncles, bœuf, poulet, porc rôti, crevettes et légumes.",
  "Seafood Delight": "Délice de la mer",
  "A special combination of shrimp, scallop, and crab meat, sauteed with garden vegetables and white sauce": "Une combinaison spéciale de crevettes, pétoncles et chair de crabe, sautée avec des légumes du jardin dans une sauce blanche.",
  "Shrimp with Garlic Sauce": "Crevettes à l'ail",
  "Scallops with Garlic Sauce": "Pétoncles à l'ail",
  "Kung Po Shrimp": "Crevettes Kung Po",
  "Shrimp with peanuts, green peppers, carrots, baby corn and celery sauteed with spicy sauce": "Crevettes sautées aux arachides, poivrons verts, carottes, maïs miniature et céleri, dans une sauce épicée.",
  "Kung Po Chicken": "Poulet Kung Po",
  "Chicken with peanuts, green peppers, carrots, baby corn and celery with spicy sauce": "Poulet aux arachides, poivrons verts, carottes, maïs miniature et céleri, dans une sauce épicée.",
  "Chicken with Garlic Sauce": "Poulet à l'ail",
  "Shredded Beef with Garlic Sauce": "Bœuf émincé à l'ail",
  "Da Chian Chicken": "Poulet Da Chian",
  "Crispy chicken with celery, green pepper, broccoli, onion, and baby corn, sauteed with hot pepper in brown sauce": "Poulet croustillant avec céleri, poivron vert, brocoli, oignon et maïs miniature, sauté au piment dans une sauce brune.",
  "Chow Shan Pan (Shrimp & Chicken)": "Chow Shan Pan (crevettes et poulet)",
  "Fresh shrimp and sliced chicken sauteed with garden vegetables in a hot, spicy brown sauce.": "Crevettes fraîches et poulet tranché sautés avec des légumes du jardin dans une sauce brune épicée.",
  "Mongolian Beef": "Bœuf mongol",
  "Shredded Pork with Garlic Sauce": "Porc émincé à l'ail",
  "Bean Curd Szechuan Style": "Tofu style Szechuan",
  "Broccoli Spears with Garlic Sauce": "Brocoli à l'ail",
  "Buddha's Supreme (No Meat)": "Suprême de Bouddha (sans viande)",
  "Fresh Mixed Veg.": "Légumes frais mélangés",
  "Hunan Chicken": "Poulet Hunan",
  "Chicken Szechuan Style": "Poulet style Szechuan",
  "Beef & Scallop with Mixed Veg.": "Bœuf et pétoncles aux légumes mélangés",
  "Hunan Beef": "Bœuf Hunan",
  "Bourbon Chicken": "Poulet au bourbon",
  "Black Pepper Chicken": "Poulet au poivre noir",
  "Hunan Combination": "Combinaison Hunan",
  "Sliced tenderloin beef, chicken, and jumbo shrimp, sauteed with garden vegetables in a spicy Hunan style sauce.": "Filet de bœuf tranché, poulet et grosses crevettes, sautés avec des légumes du jardin dans une sauce épicée style Hunan.",
  "Seafood with Garlic Sauce": "Fruits de mer à l'ail",
  "Dragon & Phoenix": "Dragon et phénix",
  "Mongolian Delight": "Délice mongol",
  "Orange Flavored Shrimp": "Crevettes à l'orange",
  "Scallop w. Broccoli": "Pétoncles au brocoli",
  "Spare Ribs": "Travers de porc",
  "Pepper Steak": "Steak au poivre",
  "Boneless Spare Ribs": "Travers de porc désossés",
  "House Special Lo Mein": "Lo mein spécial de la maison",
  "Chow Mein": "Chow mein",
  "Boiled Rice": "Riz blanc",
  "Fortune Cookies (3)": "Biscuits chinois (3)",
  "Soda (Can)": "Soda (canette)",
  "Crispy Noodle (Bag)": "Nouilles croustillantes (sachet)",
  "Soda (2L)": "Soda (2 L)",
  "Yum Yum Sauce": "Sauce Yum Yum",
  "Fried Wonton": "Wontons frits"
};

// Menu item names: English -> [Chinese, Spanish]
const NAME = {
  "Vegetable Egg Roll (each)": ["素春卷（每个）", "Rollito vegetal (c/u)"],
  "Pork Egg Roll (each)": ["猪肉春卷（每个）", "Rollito de cerdo (c/u)"],
  "Crispy Spring Roll (2)": ["炸春卷（2个）", "Rollito crujiente (2)"],
  "Barbecue Spare Ribs": ["叉烧排骨", "Costillas barbacoa"],
  "Fried Wonton (10)": ["炸云吞（10个）", "Wontones fritos (10)"],
  "Fried Dumplings (8)": ["煎饺（8个）", "Dumplings fritos (8)"],
  "Steamed Dumplings (8)": ["蒸饺（8个）", "Dumplings al vapor (8)"],
  "Sweet Donuts (10)": ["炸糕（10个）", "Donas dulces (10)"],
  "Satay Beef (2)": ["沙爹牛肉（2串）", "Brochetas de res satay (2)"],
  "Shrimp Toast (4)": ["虾多士（4块）", "Tostadas de camarón (4)"],
  "Boneless Spareribs": ["无骨排", "Costillas sin hueso"],
  "Chicken Wings (8)": ["鸡翅（8个）", "Alitas de pollo (8)"],
  "PuPu Platter (for two)": ["拼盘（两人份）", "Plato PuPu (para dos)"],
  "Spring roll, spare ribs, chicken wing, sweet & sour shrimp, shrimp toast, beef teriyaki.": ["春卷、排骨、鸡翅、糖醋虾、虾多士、照烧牛肉。", "Rollito de primavera, costillas, alita de pollo, camarón agridulce, tostada de camarón, res teriyaki."],
  "Crab Rangoon (8)": ["蟹角（8个）", "Rangoon de cangrejo (8)"],
  "Chicken on a Stick (3)": ["鸡肉串（3串）", "Pollo en brocheta (3)"],
  "Wonton Soup": ["云吞汤", "Sopa de wonton"],
  "Egg Drop Soup": ["蛋花汤", "Sopa de huevo"],
  "Wonton Egg Drop Soup": ["云吞蛋花汤", "Sopa de wonton y huevo"],
  "Chicken Noodle Soup": ["鸡丝面汤", "Sopa de pollo con fideos"],
  "Chicken Rice Soup": ["鸡肉汤饭", "Sopa de pollo con arroz"],
  "Seafood Soup": ["海鲜汤", "Sopa de mariscos"],
  "Hot & Sour Soup": ["酸辣汤", "Sopa agripicante"],
  "House Special Soup": ["招牌汤", "Sopa especial de la casa"],
  "Vegetable & Tofu Soup": ["素菜豆腐汤", "Sopa de vegetales y tofu"],
  "Plain Fried Rice": ["白炒饭", "Arroz frito simple"],
  "Vegetable Fried Rice": ["素炒饭", "Arroz frito vegetal"],
  "Chicken Fried Rice": ["鸡炒饭", "Arroz frito de pollo"],
  "Roast Pork Fried Rice": ["叉烧炒饭", "Arroz frito con cerdo asado"],
  "Beef Fried Rice": ["牛肉炒饭", "Arroz frito de res"],
  "Fresh Shrimp Fried Rice": ["虾仁炒饭", "Arroz frito de camarón"],
  "House Special Fried Rice": ["招牌炒饭", "Arroz frito especial"],
  "Chicken Chow Mein": ["鸡肉炒面", "Chow mein de pollo"],
  "Roast Pork Chow Mein": ["叉烧炒面", "Chow mein de cerdo asado"],
  "Vegetable Chow Mein (no meat)": ["素炒面（无肉）", "Chow mein vegetal (sin carne)"],
  "Shrimp Chow Mein": ["虾仁炒面", "Chow mein de camarón"],
  "Beef Chow Mein": ["牛肉炒面", "Chow mein de res"],
  "House Chow Mein": ["招牌炒面", "Chow mein especial"],
  "Vegetable Lo Mein": ["素捞面", "Lo mein vegetal"],
  "Chicken Lo Mein": ["鸡捞面", "Lo mein de pollo"],
  "Roast Pork Lo Mein": ["叉烧捞面", "Lo mein de cerdo asado"],
  "Shrimp Lo Mein": ["虾仁捞面", "Lo mein de camarón"],
  "Beef Lo Mein": ["牛肉捞面", "Lo mein de res"],
  "House Lo Mein": ["招牌捞面", "Lo mein especial"],
  "Chicken Mei Fun": ["鸡肉炒米粉", "Mei fun de pollo"],
  "Pork Mei Fun": ["猪肉炒米粉", "Mei fun de cerdo"],
  "Shrimp Mei Fun": ["虾仁炒米粉", "Mei fun de camarón"],
  "Beef Mei Fun": ["牛肉炒米粉", "Mei fun de res"],
  "Singapore Style Mei Fun": ["新加坡炒米粉", "Mei fun estilo Singapur"],
  "Vegetable Egg Foo Young": ["素芙蓉蛋", "Egg foo young vegetal"],
  "Chicken Egg Foo Young": ["鸡芙蓉蛋", "Egg foo young de pollo"],
  "Roast Pork Egg Foo Young": ["叉烧芙蓉蛋", "Egg foo young de cerdo asado"],
  "Shrimp Egg Foo Young": ["虾仁芙蓉蛋", "Egg foo young de camarón"],
  "Beef Egg Foo Young": ["牛肉芙蓉蛋", "Egg foo young de res"],
  "House Egg Foo Young": ["招牌芙蓉蛋", "Egg foo young especial"],
  "Curry Chicken": ["咖喱鸡", "Pollo al curry"],
  "Moo Goo Gai Pan": ["蘑菇鸡片", "Pollo con champiñones (moo goo gai pan)"],
  "Chicken with Broccoli": ["西兰花炒鸡", "Pollo con brócoli"],
  "Chicken with Snow Peas": ["荷兰豆炒鸡", "Pollo con chícharos chinos"],
  "Chicken with Almonds": ["杏仁鸡", "Pollo con almendras"],
  "Chicken with Cashew Nuts": ["腰果鸡", "Pollo con nueces de la India"],
  "Chicken with Mixed Vegetables": ["什锦蔬菜炒鸡", "Pollo con verduras mixtas"],
  "Sweet & Sour Chicken": ["糖醋鸡", "Pollo agridulce"],
  "Moo Shu Chicken": ["木须鸡", "Pollo moo shu"],
  "Honey Chicken": ["蜂蜜鸡", "Pollo con miel"],
  "Roast Pork with Chinese Vegetables": ["叉烧炒青菜", "Cerdo asado con verduras chinas"],
  "Roast Pork with Mushrooms": ["叉烧炒蘑菇", "Cerdo asado con champiñones"],
  "Roast Pork with Snow Peas": ["叉烧炒荷兰豆", "Cerdo asado con chícharos chinos"],
  "Roast Pork with Broccoli": ["叉烧炒西兰花", "Cerdo asado con brócoli"],
  "Roast Pork with Mixed Vegetables": ["叉烧炒什锦菜", "Cerdo asado con verduras mixtas"],
  "Sweet & Sour Pork": ["糖醋肉", "Cerdo agridulce"],
  "Moo Shu Pork": ["木须肉", "Cerdo moo shu"],
  "Pepper Steak with Onion": ["黑椒洋葱牛柳", "Bistec de pimienta con cebolla"],
  "Beef with Chinese Vegetables": ["牛肉炒青菜", "Res con verduras chinas"],
  "Beef with Oyster Sauce": ["蚝油牛肉", "Res en salsa de ostión"],
  "Beef with Mushrooms": ["蘑菇牛肉", "Res con champiñones"],
  "Beef with Curry Sauce": ["咖喱牛肉", "Res al curry"],
  "Beef with Broccoli": ["西兰花牛肉", "Res con brócoli"],
  "Beef with Snow Peas": ["荷兰豆牛肉", "Res con chícharos chinos"],
  "Beef with Mixed Vegetables": ["什锦蔬菜牛肉", "Res con verduras mixtas"],
  "Shrimp with Lobster Sauce": ["龙虾酱虾仁", "Camarón en salsa de langosta"],
  "Shrimp with Chinese Vegetables": ["青菜炒虾仁", "Camarón con verduras chinas"],
  "Shrimp with Broccoli": ["西兰花炒虾仁", "Camarón con brócoli"],
  "Shrimp with Curry Sauce": ["咖喱虾", "Camarón al curry"],
  "Shrimp with Black Bean Sauce": ["豆豉虾仁", "Camarón en salsa de frijol negro"],
  "Shrimp with Almonds": ["杏仁虾仁", "Camarón con almendras"],
  "Shrimp with Snow Peas": ["荷兰豆炒虾仁", "Camarón con chícharos chinos"],
  "Shrimp with Cashew Nuts": ["腰果虾仁", "Camarón con nueces de la India"],
  "Shrimp with Mixed Vegetables": ["什锦炒虾仁", "Camarón con verduras mixtas"],
  "Scallop with Broccoli": ["西兰花炒扇贝", "Callo de hacha con brócoli"],
  "Scallop with Mixed Vegetables": ["什锦炒扇贝", "Callo de hacha con verduras mixtas"],
  "Sweet & Sour Shrimp": ["糖醋虾", "Camarón agridulce"],
  "General Tso's Chicken": ["左宗棠鸡", "Pollo General Tso"],
  "Crispy golden tender chicken served in a mildly seasoned sauce with broccoli.": ["外酥内嫩的鸡块，配以微辣调味酱汁和西兰花。", "Trozos de pollo crujientes en salsa ligeramente sazonada, con brócoli."],
  "Orange Flavored Chicken": ["陈皮鸡", "Pollo con sabor a naranja"],
  "Crispy chunk of chicken, delicately sauteed, seasoned with imported orange peels with broccoli": ["外酥鸡块，精心炒制，配进口陈皮和西兰花。", "Trozos de pollo crujientes salteados con cáscara de naranja importada y brócoli."],
  "Sesame Chicken": ["芝麻鸡", "Pollo de sésamo"],
  "Crispy golden tender chicken served in a mildly seasoned sauce with broccoli and sesame.": ["外酥鸡块，配以微辣酱汁、西兰花和芝麻。", "Pollo crujiente en salsa ligeramente sazonada, con brócoli y sésamo."],
  "Happy Family": ["全家福", "Familia feliz"],
  "Scallop, beef, chicken, roast pork, shrimp and veg.": ["扇贝、牛肉、鸡肉、叉烧、虾仁和蔬菜。", "Callo, res, pollo, cerdo asado, camarón y verduras."],
  "Seafood Delight": ["海鲜美味", "Delicia de mariscos"],
  "A special combination of shrimp, scallop, and crab meat, sauteed with garden vegetables and white sauce": ["虾仁、扇贝与蟹肉的特别组合，配时蔬和白酱炒制。", "Combinación especial de camarón, callo y cangrejo, salteados con verduras y salsa blanca."],
  "Shrimp with Garlic Sauce": ["蒜香虾", "Camarón con salsa de ajo"],
  "Scallops with Garlic Sauce": ["蒜香扇贝", "Callos con salsa de ajo"],
  "Kung Po Shrimp": ["宫保虾仁", "Camarón Kung Po"],
  "Shrimp with peanuts, green peppers, carrots, baby corn and celery sauteed with spicy sauce": ["虾仁配花生、青椒、胡萝卜、玉米笋和芹菜，辣味酱炒。", "Camarón con cacahuates, pimientos verdes, zanahoria, maíz tierno y apio, con salsa picante."],
  "Kung Po Chicken": ["宫保鸡丁", "Pollo Kung Po"],
  "Chicken with peanuts, green peppers, carrots, baby corn and celery with spicy sauce": ["鸡丁配花生、青椒、胡萝卜、玉米笋和芹菜，辣味酱汁。", "Pollo con cacahuates, pimientos verdes, zanahoria, maíz tierno y apio, con salsa picante."],
  "Chicken with Garlic Sauce": ["蒜香鸡", "Pollo con salsa de ajo"],
  "Shredded Beef with Garlic Sauce": ["蒜香牛肉丝", "Res desmenuzada con salsa de ajo"],
  "Da Chian Chicken": ["大煎鸡", "Pollo Da Chian"],
  "Crispy chicken with celery, green pepper, broccoli, onion, and baby corn, sauteed with hot pepper in brown sauce": ["外酥鸡块配芹菜、青椒、西兰花、洋葱和玉米笋，以辣椒褐色酱汁炒制。", "Pollo crujiente con apio, pimiento verde, brócoli, cebolla y maíz tierno, con chile en salsa café."],
  "Chow Shan Pan (Shrimp & Chicken)": ["炒三鲜（虾仁与鸡肉）", "Chow Shan Pan (camarón y pollo)"],
  "Fresh shrimp and sliced chicken sauteed with garden vegetables in a hot, spicy brown sauce.": ["鲜虾与鸡片配时蔬，以香辣褐色酱汁炒制。", "Camarón fresco y pollo en tiras con verduras, en salsa café picante."],
  "Mongolian Beef": ["蒙古牛肉", "Res mongola"],
  "Shredded Pork with Garlic Sauce": ["蒜香肉丝", "Cerdo desmenuzado con salsa de ajo"],
  "Bean Curd Szechuan Style": ["四川豆腐", "Tofu estilo Szechuan"],
  "Broccoli Spears with Garlic Sauce": ["蒜香西兰花", "Brócoli con salsa de ajo"],
  "Buddha's Supreme (No Meat)": ["罗汉大餐（无肉）", "Suprema de Buda (sin carne)"],
  "Fresh Mixed Veg.": ["时令什锦菜", "Verduras mixtas frescas"],
  "Hunan Chicken": ["湖南鸡", "Pollo estilo Hunan"],
  "Chicken Szechuan Style": ["四川鸡", "Pollo estilo Szechuan"],
  "Beef & Scallop with Mixed Veg.": ["牛肉扇贝什锦菜", "Res y callo con verduras mixtas"],
  "Hunan Beef": ["湖南牛肉", "Res estilo Hunan"],
  "Bourbon Chicken": ["波本鸡", "Pollo bourbon"],
  "Black Pepper Chicken": ["黑椒鸡", "Pollo con pimienta negra"],
  "Hunan Combination": ["湖南综合", "Combinación Hunan"],
  "Sliced tenderloin beef, chicken, and jumbo shrimp, sauteed with garden vegetables in a spicy Hunan style sauce.": ["牛柳片、鸡肉与大虾，配时蔬，以湖南辣味酱炒制。", "Res en tiras, pollo y camarones jumbo, salteados con verduras en salsa picante estilo Hunan."],
  "Seafood with Garlic Sauce": ["蒜香海鲜", "Mariscos con salsa de ajo"],
  "Dragon & Phoenix": ["龙凤呈祥", "Dragón y fénix"],
  "Mongolian Delight": ["蒙古美味", "Delicia mongola"],
  "Orange Flavored Shrimp": ["陈皮虾", "Camarón con sabor a naranja"],
  "Scallop w. Broccoli": ["西兰花炒扇贝", "Callo de hacha con brócoli"],
  "Spare Ribs": ["排骨", "Costillas"],
  "Pepper Steak": ["黑椒牛柳", "Bistec de pimienta"],
  "Boneless Spare Ribs": ["无骨排骨", "Costillas sin hueso"],
  "House Special Lo Mein": ["招牌捞面", "Lo mein especial"],
  "Chow Mein": ["炒面", "Chow mein"],
  "Boiled Rice": ["白饭", "Arroz blanco"],
  "Fortune Cookies (3)": ["幸运饼干（3个）", "Galletas de la fortuna (3)"],
  "Soda (Can)": ["汽水（罐装）", "Refresco (lata)"],
  "Crispy Noodle (Bag)": ["炸面条（袋）", "Fideos crujientes (bolsa)"],
  "Soda (2L)": ["汽水（2升）", "Refresco (2 L)"],
  "Yum Yum Sauce": ["Yum Yum 酱", "Salsa Yum Yum"],
  "Fried Wonton": ["炸云吞", "Wontones fritos"],
};

// Menu data (English names and prices as on the restaurant's menu)
const MENU = {
  starters: [
    { title: "sec_appetizers", items: [
      ["Vegetable Egg Roll (each)", "1.50"], ["Pork Egg Roll (each)", "1.75"], ["Crispy Spring Roll (2)", "4.55"],
      ["Barbecue Spare Ribs", "8.75+"], ["Fried Wonton (10)", "5.30"], ["Fried Dumplings (8)", "7.95"],
      ["Steamed Dumplings (8)", "7.95"], ["Sweet Donuts (10)", "5.95"], ["Satay Beef (2)", "5.05"],
      ["Shrimp Toast (4)", "5.25"], ["Boneless Spareribs", "10.55"], ["Chicken Wings (8)", "8.95"],
      ["PuPu Platter (for two)", "14.55", "Spring roll, spare ribs, chicken wing, sweet & sour shrimp, shrimp toast, beef teriyaki."],
      ["Crab Rangoon (8)", "6.75"], ["Chicken on a Stick (3)", "5.95"]
    ]},
    { title: "sec_soups", note: "note_soups", items: [
      ["Wonton Soup", "3.85+"], ["Egg Drop Soup", "3.65+"], ["Wonton Egg Drop Soup", "3.85+"],
      ["Chicken Noodle Soup", "3.65+"], ["Chicken Rice Soup", "3.65+"], ["Seafood Soup", "8.75"],
      ["Hot & Sour Soup", "4.15+"], ["House Special Soup", "7.15"], ["Vegetable & Tofu Soup", "6.75"]
    ]}
  ],
  rice: [
    { title: "sec_fried", items: [
      ["Plain Fried Rice", "5.75+"], ["Vegetable Fried Rice", "7.15+"], ["Chicken Fried Rice", "7.15+"],
      ["Roast Pork Fried Rice", "7.15+"], ["Beef Fried Rice", "7.65+"], ["Fresh Shrimp Fried Rice", "7.65+"],
      ["House Special Fried Rice", "7.65+"]
    ]},
    { title: "sec_chow", note: "note_chow", items: [
      ["Chicken Chow Mein", "9.85"], ["Roast Pork Chow Mein", "9.85"], ["Vegetable Chow Mein (no meat)", "9.85"],
      ["Shrimp Chow Mein", "10.35"], ["Beef Chow Mein", "10.35"], ["House Chow Mein", "10.35"]
    ]},
    { title: "sec_lo", note: "note_lo", items: [
      ["Vegetable Lo Mein", "10.05"], ["Chicken Lo Mein", "10.05"], ["Roast Pork Lo Mein", "10.05"],
      ["Shrimp Lo Mein", "10.55"], ["Beef Lo Mein", "10.55"], ["House Lo Mein", "10.55"]
    ]},
    { title: "sec_mei", items: [
      ["Chicken Mei Fun", "10.35"], ["Pork Mei Fun", "10.35"], ["Shrimp Mei Fun", "10.65"],
      ["Beef Mei Fun", "10.65"], ["Singapore Style Mei Fun", "11.05"]
    ]},
    { title: "sec_egg", note: "note_rice", items: [
      ["Vegetable Egg Foo Young", "11.85"], ["Chicken Egg Foo Young", "11.85"], ["Roast Pork Egg Foo Young", "11.85"],
      ["Shrimp Egg Foo Young", "12.25"], ["Beef Egg Foo Young", "12.25"], ["House Egg Foo Young", "12.25"]
    ]}
  ],
  entrees: [
    { title: "sec_chicken", note: "note_rice", items: [
      ["Curry Chicken", "7.75+"], ["Moo Goo Gai Pan", "7.75+"], ["Chicken with Broccoli", "7.75+"],
      ["Chicken with Snow Peas", "7.75+"], ["Chicken with Almonds", "7.75+"], ["Chicken with Cashew Nuts", "7.75+"],
      ["Chicken with Mixed Vegetables", "7.75+"], ["Sweet & Sour Chicken", "7.85+"], ["Moo Shu Chicken", "11.35"], ["Honey Chicken", "11.35"]
    ]},
    { title: "sec_pork", note: "note_rice", items: [
      ["Roast Pork with Chinese Vegetables", "7.55+"], ["Roast Pork with Mushrooms", "7.55+"], ["Roast Pork with Snow Peas", "7.55+"],
      ["Roast Pork with Broccoli", "7.55+"], ["Roast Pork with Mixed Vegetables", "7.55+"], ["Sweet & Sour Pork", "7.85+"], ["Moo Shu Pork", "11.35"]
    ]},
    { title: "sec_beef", note: "note_rice", items: [
      ["Pepper Steak with Onion", "8.55+"], ["Beef with Chinese Vegetables", "8.55+"], ["Beef with Oyster Sauce", "8.55+"],
      ["Beef with Mushrooms", "8.55+"], ["Beef with Curry Sauce", "8.55+"], ["Beef with Broccoli", "8.55+"],
      ["Beef with Snow Peas", "8.55+"], ["Beef with Mixed Vegetables", "8.55+"]
    ]},
    { title: "sec_seafood", note: "note_rice", items: [
      ["Shrimp with Lobster Sauce", "9.15+"], ["Shrimp with Chinese Vegetables", "9.15+"], ["Shrimp with Broccoli", "9.15+"],
      ["Shrimp with Curry Sauce", "9.15+"], ["Shrimp with Black Bean Sauce", "9.15+"], ["Shrimp with Almonds", "9.15+"],
      ["Shrimp with Snow Peas", "9.15+"], ["Shrimp with Cashew Nuts", "9.15+"], ["Shrimp with Mixed Vegetables", "9.15+"],
      ["Scallop with Broccoli", "9.15+"], ["Scallop with Mixed Vegetables", "9.15+"], ["Sweet & Sour Shrimp", "9.15+"]
    ]}
  ],
  specialties: [
    { title: "sec_chef", note: "note_rice", items: [
      ["General Tso's Chicken", "12.85", "Crispy golden tender chicken served in a mildly seasoned sauce with broccoli."],
      ["Orange Flavored Chicken", "12.85", "Crispy chunk of chicken, delicately sauteed, seasoned with imported orange peels with broccoli"],
      ["Sesame Chicken", "12.85", "Crispy golden tender chicken served in a mildly seasoned sauce with broccoli and sesame."],
      ["Bourbon Chicken", "12.85"], ["Black Pepper Chicken", "12.95"],
      ["Da Chian Chicken", "12.85", "Crispy chicken with celery, green pepper, broccoli, onion, and baby corn, sauteed with hot pepper in brown sauce"],
      ["Hunan Chicken", "11.85"], ["Chicken Szechuan Style", "11.85"], ["Kung Po Chicken", "11.85", "Chicken with peanuts, green peppers, carrots, baby corn and celery with spicy sauce"],
      ["Chicken with Garlic Sauce", "11.85"], ["Happy Family", "15.85", "Scallop, beef, chicken, roast pork, shrimp and veg."],
      ["Mongolian Beef", "12.40"], ["Shredded Beef with Garlic Sauce", "12.40"], ["Hunan Beef", "12.40"],
      ["Hunan Combination", "13.85", "Sliced tenderloin beef, chicken, and jumbo shrimp, sauteed with garden vegetables in a spicy Hunan style sauce."],
      ["Chow Shan Pan (Shrimp & Chicken)", "13.55", "Fresh shrimp and sliced chicken sauteed with garden vegetables in a hot, spicy brown sauce."],
      ["Beef & Scallop with Mixed Veg.", "13.55"],
      ["Shrimp with Garlic Sauce", "13.15"], ["Scallops with Garlic Sauce", "13.15"], ["Kung Po Shrimp", "13.15", "Shrimp with peanuts, green peppers, carrots, baby corn and celery sauteed with spicy sauce"],
      ["Orange Flavored Shrimp", "14.65"], ["Mongolian Delight", "13.85"], ["Seafood Delight", "15.85", "A special combination of shrimp, scallop, and crab meat, sauteed with garden vegetables and white sauce"],
      ["Seafood with Garlic Sauce", "15.85"], ["Dragon & Phoenix", "15.59"],
      ["Shredded Pork with Garlic Sauce", "11.40"], ["Bean Curd Szechuan Style", "11.15"], ["Broccoli Spears with Garlic Sauce", "10.60"],
      ["Buddha's Supreme (No Meat)", "10.95"], ["Fresh Mixed Veg.", "10.40"]
    ]}
  ],
  combos: [
    { title: "sec_combo", note: "note_combo", items: [
      ["Roast Pork Lo Mein", "10.55"], ["Chicken Lo Mein", "10.55"], ["Shrimp Lo Mein", "10.55"], ["Beef Lo Mein", "10.55"],
      ["General Tso's Chicken", "10.55"], ["Kung Po Chicken", "10.55"], ["Chicken with Cashew Nuts", "10.55"], ["Sesame Chicken", "10.55"],
      ["Chicken Chow Mein", "10.55"], ["Shrimp Chow Mein", "10.55"], ["Roast Pork with Chinese Vegetables", "10.55"],
      ["Shrimp with Lobster Sauce", "10.55"], ["Pepper Steak", "10.55"], ["Spare Ribs", "10.75"], ["Moo Goo Gai Pan", "10.55"],
      ["Roast Pork Egg Foo Young", "12.35"], ["Chicken with Broccoli", "10.55"], ["Beef with Broccoli", "10.55"],
      ["Sweet & Sour Pork", "10.55"], ["Sweet & Sour Chicken", "10.55"], ["Chicken with Mixed Vegetables", "10.55"],
      ["Beef with Mixed Vegetables", "10.55"], ["Shrimp with Mixed Vegetables", "10.55"], ["Beef with Mushrooms", "10.55"],
      ["Shrimp with Garlic Sauce", "10.55"], ["Chicken with Garlic Sauce", "10.55"], ["Hunan Chicken", "10.55"],
      ["Hunan Beef", "10.55"], ["Da Chian Chicken", "10.55"], ["Mongolian Beef", "10.55"],
      ["Vegetable Lo Mein", "10.55"], ["House Special Lo Mein", "10.55"], ["Boneless Spare Ribs", "10.75"]
    ]}
  ],
  sides: [
    { title: "sec_sides", items: [
      ["Boiled Rice", "3.05+"], ["Crispy Noodle (Bag)", "0.85"], ["Fortune Cookies (3)", "1.50"],
      ["Yum Yum Sauce", "1.00"], ["Soda (Can)", "1.55"], ["Soda (2L)", "4.99"]
    ]}
  ]
};

// The larger size of every item marked (+) in MENU: a quart, or a large order of spare ribs.
const LARGE_PRICE = {
  "Barbecue Spare Ribs": 15.95,
  "Wonton Soup": 6.05, "Wonton Egg Drop Soup": 6.05,
  "Egg Drop Soup": 5.15,
  "Chicken Noodle Soup": 5.55, "Chicken Rice Soup": 5.55,
  "Hot & Sour Soup": 6.35,
  "Boiled Rice": 4.05,
  "Plain Fried Rice": 7.95,
  "Roast Pork Fried Rice": 9.55, "Vegetable Fried Rice": 9.55, "Chicken Fried Rice": 9.55,
  "Fresh Shrimp Fried Rice": 10.05, "Beef Fried Rice": 10.05, "House Special Fried Rice": 10.05,
  "Sweet & Sour Chicken": 11.35, "Sweet & Sour Pork": 11.35,
  "Curry Chicken": 11.15, "Moo Goo Gai Pan": 11.15, "Chicken with Broccoli": 11.15, "Chicken with Snow Peas": 11.15,
  "Chicken with Almonds": 11.15, "Chicken with Cashew Nuts": 11.15, "Chicken with Mixed Vegetables": 11.15,
  "Roast Pork with Chinese Vegetables": 10.55, "Roast Pork with Mushrooms": 10.55, "Roast Pork with Snow Peas": 10.55, "Roast Pork with Broccoli": 10.55,
  "Roast Pork with Mixed Vegetables": 10.55,
  "Pepper Steak with Onion": 11.95, "Beef with Chinese Vegetables": 11.95, "Beef with Oyster Sauce": 11.95, "Beef with Mushrooms": 11.95,
  "Beef with Curry Sauce": 11.95, "Beef with Broccoli": 11.95, "Beef with Snow Peas": 11.95, "Beef with Mixed Vegetables": 11.95,
  "Sweet & Sour Shrimp": 12.55, "Shrimp with Lobster Sauce": 12.55, "Shrimp with Chinese Vegetables": 12.55, "Shrimp with Broccoli": 12.55,
  "Shrimp with Curry Sauce": 12.55, "Shrimp with Black Bean Sauce": 12.55, "Shrimp with Almonds": 12.55, "Shrimp with Snow Peas": 12.55,
  "Shrimp with Cashew Nuts": 12.55, "Shrimp with Mixed Vegetables": 12.55, "Scallop with Broccoli": 12.55, "Scallop with Mixed Vegetables": 12.55,
};

const TABS = {
  all: ["starters", "rice", "entrees", "specialties", "combos", "sides"],
  starters: ["starters"], rice: ["rice"], entrees: ["entrees"], specialties: ["specialties"], combos: ["combos"], sides: ["sides"]
};

// ================= State & helpers =================
const DELIVERY_FEE = 3, DELIVERY_MIN = 15;
const CART = loadCart();
// The cart is kept on this device for 12 hours, so it survives changing pages. Prices always come from MENU.
function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem("gw_cart"));
    return Date.now() - saved.at > 12 * 3600 * 1000 ? [] : readItems(saved.items);
  } catch (_) { return []; }
}
function readItems(items) {
  return items.flatMap(s => {
    const groups = Object.keys(MENU).filter(k => (k === "combos") === !!s.combo);
    const hit = groups.flatMap(k => MENU[k]).flatMap(sec => sec.items).find(i => i[0] === s.name);
    return hit && s.qty > 0 ? [{ name: hit[0], price: parseFloat(hit[1]), plus: String(hit[1]).includes("+"), combo: !!s.combo, large: !!s.large && hit[0] in LARGE_PRICE && !s.combo, qty: Math.min(99, Math.floor(s.qty)) }] : [];
  });
}
const packItems = () => ({ at: Date.now(), items: CART.map(c => ({ name: c.name, combo: c.combo, large: c.large, qty: c.qty })) });
function saveCart() {
  try { localStorage.setItem("gw_cart", JSON.stringify(packItems())); } catch (_) { /* private browsing */ }
}
// The dishes of the last finished order stay on this device for half a year, to order them again. Never a name, phone or address.
function saveLast() {
  try { localStorage.setItem("gw_last", JSON.stringify(packItems())); } catch (_) { /* private browsing */ }
}
function lastOrder() {
  try {
    const saved = JSON.parse(localStorage.getItem("gw_last"));
    return Date.now() - saved.at > 182 * 86400 * 1000 ? [] : readItems(saved.items);
  } catch (_) { return []; }
}
// The 3D picture that suits a dish, from images/3d/. The first line that fits wins, and a takeout box is used when none does.
const PICTURES = [
  [/^(vegetable (?!egg)|plain|bean curd|broccoli spears|buddha|fresh mixed)/i, "box"], [/egg roll|spring roll/i, "eggroll"], [/egg foo/i, "eggfoo"], [/soup/i, "soup"],
  [/fried rice/i, "rice"], [/lo mein/i, "wok"], [/chow mein/i, "chow"], [/mei fun/i, "bowl"], [/rib/i, "ribs"], [/rangoon|toast|satay|pupu/i, "box"],
  [/family|combination|delight|dragon|chow shan/i, "chef"], [/shrimp|scallop|seafood/i, "shrimp"], [/beef|steak/i, "beef"], [/pork/i, "ribs"],
  [/sweet & sour chicken/i, "dishSweet"], [/kung po/i, "dishKung"], [/general tso|sesame|orange|honey|bourbon/i, "dishTso"], [/chicken/i, "chicken"], [/fortune cookie/i, "cookie"]
];
const pictureOf = name => (PICTURES.find(([words]) => words.test(name)) || [0, "box"])[1];
const ITEMS = [];
let LANG = (() => {
  let saved = null;
  try { saved = localStorage.getItem("gw_lang"); } catch (_) { /* storage is blocked: use the browser language */ }
  if (saved && I18N[saved]) return saved;
  const nav = (navigator.language || "en").slice(0, 2);
  return I18N[nav] ? nav : "en";
})();
let CURRENT_TAB = "all";
const money = n => "$" + n.toFixed(2);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const unit = c => c.large ? LARGE_PRICE[c.name] : c.price;
const sizeName = (c, large) => T(c.name === "Barbecue Spare Ribs" ? (large ? "size_lg" : "size_sm") : (large ? "size_qt" : "size_pt"));
// How a cart line reads in the order summary, always in English for the kitchen
const lineText = c => c.name + (c.combo ? " (Combo)" : "") + (c.plus ? (c.name === "Barbecue Spare Ribs" ? (c.large ? ", Large" : ", Small") : (c.large ? ", Quart" : ", Pint")) : "");
const subtotal = () => CART.reduce((s, i) => s + unit(i) * i.qty, 0);
const itemCount = () => CART.reduce((s, i) => s + i.qty, 0);
const fulfilment = () => document.querySelector('input[name="fulfil"]:checked').value;
const field = id => document.getElementById(id).value.trim();

function T(key, vars) {
  let s = (I18N[LANG] && I18N[LANG][key]) || I18N.en[key] || key;
  if (vars) Object.keys(vars).forEach(k => { s = s.replace("{" + k + "}", () => vars[k]); });
  return s;
}
function N(name) {
  if (LANG === "fr") return NAME_FR[name] || name;
  const e = NAME[name];
  if (!e) return name;
  return LANG === "zh" ? e[0] : LANG === "es" ? e[1] : name;
}
// Opening a dialog moves focus into it. Closing it returns focus to the control that opened it.
let MODAL_OPENER = null;
function openModal(id) {
  const m = document.getElementById(id);
  MODAL_OPENER = document.activeElement;
  m.classList.add("open");
  const first = m.querySelector("button, input, select, textarea");
  if (first) first.focus();
}
// The Tab key stays inside an open window
document.addEventListener("keydown", e => {
  const box = e.key === "Tab" && document.querySelector(".overlay.open .panel");
  if (!box) return;
  const all = [...box.querySelectorAll("a[href], button, input, select, textarea")].filter(el => !el.disabled && el.offsetParent !== null);
  const first = all[0], last = all[all.length - 1], here = document.activeElement;
  if (!box.contains(here) || here === (e.shiftKey ? first : last)) { e.preventDefault(); (e.shiftKey ? last : first).focus(); }
});
function closeModal(id) {
  document.getElementById(id).classList.remove("open");
  if (MODAL_OPENER && document.contains(MODAL_OPENER) && MODAL_OPENER.offsetParent !== null) MODAL_OPENER.focus();
  MODAL_OPENER = null;
}

// ================= Menu =================
function renderMenu() {
  const grid = document.getElementById("menu-grid");
  grid.innerHTML = "";
  ITEMS.length = 0;
  TABS[CURRENT_TAB].forEach(key => {
    MENU[key].flatMap(section => {
      const MAX = 10, n = Math.ceil(section.items.length / MAX), size = Math.ceil(section.items.length / n);
      return Array.from({ length: n }, (_, k) => ({ ...section, note: k ? null : section.note, items: section.items.slice(k * size, (k + 1) * size) }));
    }).forEach(section => {
      const card = document.createElement("div");
      card.className = "menu-card";
      let html = `<h3><span class="sec3d" data-section="${section.title}" aria-hidden="true"></span>${T(section.title)}</h3>`; // 3d.js fills in the picture
      if (section.note) html += `<div class="note">${T(section.note)}</div>`;
      section.items.forEach(([name, price, desc]) => {
        const idx = ITEMS.push({ name, price: parseFloat(price), plus: String(price).includes("+"), combo: key === "combos" }) - 1;
        html += `<div class="item" data-dish="${esc(name)}" data-find="${esc(searchWords(name, desc, section.title))}"><div class="name"><button class="dish-open" type="button">${esc(N(name))}</button>${desc ? `<span class="desc">${esc(N(desc))}</span>` : ""}</div>` +
          `<div class="price-wrap"><div class="price">$${price}</div>` +
          `<button class="add-btn" type="button" data-idx="${idx}" aria-label="${esc(T("add_label", { n: N(name) }))}">+</button></div></div>`;
      });
      card.innerHTML = html;
      grid.appendChild(card);
    });
  });
  findDishes();
}

// Search: a dish can be found by its name in any of the four languages, its description or its section.
const plain = s => s.normalize("NFD").replace(/[\u0300-\u036f'’]/g, "").toLowerCase().replace(/œ/g, "oe").replace(/[^\p{L}\p{N}]+/gu, " ");
const SAME_WORD = { pao: "po", veggie: "vegetable", veggies: "vegetable" };
function searchWords(name, desc, title) {
  const all = [name, ...(NAME[name] || []), NAME_FR[name], desc, ...["en", "zh", "es", "fr"].map(l => I18N[l][title])];
  return [...new Set(plain(all.filter(Boolean).join(" ")).trim().split(" "))].join(" ");
}
// Words match from their start, and a plural finds the singular: "camarones" finds "camarón".
// Chinese has no spaces, so it matches anywhere in the name.
function wordFits(w, words) {
  return /[a-z0-9]/.test(w) ? words.some(t => t.startsWith(w) || (t.length > 2 && w.startsWith(t) && w.length - t.length < 3)) : words.some(t => t.includes(w));
}
function findDishes() {
  const box = document.getElementById("menu-search");
  if (!box) return;
  const words = plain(box.value).trim().split(" ").filter(Boolean).map(w => SAME_WORD[w] || w);
  let found = 0;
  document.querySelectorAll("#menu-grid .menu-card").forEach(card => {
    let any = false;
    card.querySelectorAll(".item").forEach(item => {
      const has = item.dataset.find.split(" "), hit = words.every(w => wordFits(w, has));
      item.classList.toggle("hidden", !hit);
      if (hit) { any = true; found++; }
    });
    card.classList.toggle("hidden", !any);
  });
  document.getElementById("find-clear").classList.toggle("hidden", !box.value);
  document.getElementById("find-note").textContent = !words.length ? "" : found ? T("find_count", { n: found }) : T("find_none", { q: box.value.trim() });
}
// After choosing a category or searching, start at the top of the results
function menuTop() {
  const tools = document.getElementById("menu-tools"), grid = document.getElementById("menu-grid");
  const under = tools.getBoundingClientRect().bottom - grid.getBoundingClientRect().top;
  if (under > 60) window.scrollBy({ top: -under - 16, behavior: "instant" });
}

// Popular dishes take their price from MENU, so a price only changes in one place.
function dishByName(name) {
  const hit = Object.keys(MENU).filter(k => k !== "combos").flatMap(k => MENU[k]).flatMap(sec => sec.items).find(i => i[0] === name);
  return hit && { name, price: parseFloat(hit[1]), plus: String(hit[1]).includes("+"), combo: false };
}
function renderPopular() {
  document.querySelectorAll("[data-price]").forEach(el => {
    const it = dishByName(el.dataset.price);
    if (it) el.textContent = (it.plus ? T("fav_from") + " " : "") + money(it.price);
  });
  document.querySelectorAll("[data-add]").forEach(b => b.setAttribute("aria-label", `${T("add_cart")}: ${N(b.dataset.add)}`));
  const all = document.querySelector("[data-all-dishes]");
  if (all) all.textContent = T("all_dishes", { n: Object.values(MENU).flat().reduce((n, sec) => n + sec.items.length, 0) });
}

// Jumps to a dish on the menu, shows it for a moment, and focuses its + button.
function showDish(name) {
  document.getElementById("menu-search").value = "";
  if (CURRENT_TAB !== "all") { CURRENT_TAB = "all"; applyLang(); } else findDishes();
  // Show every card at once, so the page is not empty on the way to the dish
  document.querySelectorAll("#menu-grid .menu-card").forEach(c => c.classList.add("lit", "settled"));
  const item = [...document.querySelectorAll(".item")].find(i => i.dataset.dish === name);
  if (!item) return;
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  item.scrollIntoView({ block: "center", behavior: calm ? "auto" : "smooth" });
  item.querySelector(".add-btn").focus({ preventScroll: true });
  document.querySelectorAll(".item.found").forEach(i => i.classList.remove("found"));
  void item.offsetWidth;
  item.classList.add("found");
  clearTimeout(showDish.timer);
  showDish.timer = setTimeout(() => item.classList.remove("found"), 2700);
}

// ================= Cart =================
function addItem(it, qty = 1, large = false) {
  const same = CART.find(c => c.name === it.name && c.combo === it.combo && c.large === large);
  if (same) same.qty += qty;
  else CART.push({ name: it.name, price: it.price, plus: it.plus, combo: it.combo, large, qty });
  saveCart();
  updateCart();
  document.dispatchEvent(new CustomEvent("cartadd", { detail: { name: it.name, combo: it.combo, large, qty } })); // dish.js shows a message
}
function takeBack({ name, combo, large, qty }) {
  const i = CART.findIndex(c => c.name === name && c.combo === combo && c.large === large);
  if (i > -1) changeQty(i, -qty);
}
function setSize(i, large) {
  const line = CART[i], same = CART.find(c => c !== line && c.name === line.name && c.combo === line.combo && c.large === large);
  if (same) { same.qty += line.qty; CART.splice(i, 1); } else line.large = large;
  saveCart();
  updateCart();
}
function changeQty(i, delta) {
  CART[i].qty += delta;
  if (CART[i].qty <= 0) CART.splice(i, 1);
  saveCart();
  updateCart();
}
// Small dishes offered in the cart, in this order, unless they are already in it
const EXTRAS = ["Crab Rangoon (8)", "Pork Egg Roll (each)", "Wonton Soup", "Vegetable Egg Roll (each)", "Steamed Dumplings (8)"];
const listItems = (items, max) => items.slice(0, max).map(c => `${c.qty} × ${N(c.name)}${c.combo ? ` (${T("combo")})` : ""}`).join(", ") +
  (items.length > max ? " " + T("and_more", { n: items.length - max }) : "");
function againHTML() {
  const last = CART.length ? [] : lastOrder();
  return last.length ? `<div class="again"><div><strong>${T("again_t")}</strong><span>${esc(listItems(last, 3))}</span></div><button class="btn" type="button" data-again>${T("again_add")}</button></div>` : "";
}
function renderExtras() {
  const sub = subtotal(), meter = document.getElementById("cart-meter"), enough = sub >= DELIVERY_MIN, shut = CART.length ? shutText("pickup") : "";
  if (!meter) return; // a page saved in the browser before this was added
  meter.classList.toggle("hidden", !CART.length || !!shut);
  meter.classList.toggle("full", enough);
  meter.style.setProperty("--p", Math.min(1, sub / DELIVERY_MIN).toFixed(3));
  meter.querySelector("p").textContent = enough ? T("min_ok", { fee: money(DELIVERY_FEE) }) : T("min_more", { more: money(DELIVERY_MIN - sub) });
  const offer = CART.length && !shut ? EXTRAS.filter(n => !CART.some(c => c.name === n)).slice(0, 3).map(dishByName).filter(Boolean) : [];
  document.getElementById("cart-extras").innerHTML = againHTML() + (shut ? `<p class="notice">${esc(shut)}</p>` : "") + (offer.length ? `<strong>${T("extras_t")}</strong><div>${offer.map(it =>
    `<button type="button" data-extra="${esc(it.name)}" aria-label="${esc(T("add_label", { n: N(it.name) }))}">+ ${esc(N(it.name))} <b>${money(it.price)}</b></button>`).join("")}</div>` : "");
  document.querySelectorAll("[data-again-box]").forEach(el => { el.innerHTML = againHTML(); });
}
document.addEventListener("click", e => {
  const extra = e.target.closest("[data-extra]");
  if (extra) {
    addItem(dishByName(extra.dataset.extra));
    (document.querySelector("#cart-extras button") || document.getElementById("go-checkout")).focus(); // the button that was pressed is gone
  }
  if (e.target.closest("[data-again]")) {
    lastOrder().forEach(it => CART.push(it));
    saveCart();
    updateCart();
    if (!document.getElementById("cart-modal").classList.contains("open")) openModal("cart-modal");
  }
});
function totalsHTML(sub, fee) {
  return `<div><span>${T("subtotal")}</span><span>${money(sub)}</span></div>` +
    (fee ? `<div><span>${T("delivery_fee")}</span><span>${money(fee)}</span></div>` : "") +
    `<div class="grand"><span>${T("est_total")}</span><span>${money(sub + fee)}</span></div>`;
}
function updateCart() {
  const badge = document.getElementById("cart-count"), more = itemCount() > Number(badge.textContent);
  badge.textContent = itemCount();
  if (more) { badge.classList.remove("bump"); void badge.offsetWidth; badge.classList.add("bump"); }
  // Each + button shows how many of that dish are in the cart
  document.querySelectorAll(".add-btn").forEach(b => {
    const it = ITEMS[b.dataset.idx], q = CART.filter(c => c.name === it.name && c.combo === it.combo).reduce((s, c) => s + c.qty, 0);
    if (q) b.dataset.qty = q; else delete b.dataset.qty;
  });
  document.querySelectorAll("[data-add]").forEach(b => {
    const q = CART.filter(c => c.name === b.dataset.add && !c.combo).reduce((s, c) => s + c.qty, 0);
    if (q) b.dataset.qty = q; else delete b.dataset.qty;
  });
  // On phones the bottom bar turns into the cart once something is in it
  document.querySelector(".mobile-bar a + a").textContent = CART.length ? `${T("cart")} (${itemCount()}) · ${money(subtotal())}` : T("m_order");
  const lines = document.getElementById("cart-lines");
  const totals = document.getElementById("cart-totals");
  const note = document.getElementById("cart-empty-note");
  const goBtn = document.getElementById("go-checkout");
  renderExtras();
  if (!CART.length) {
    lines.innerHTML = "";
    totals.innerHTML = "";
    note.textContent = T("cart_empty");
    goBtn.textContent = T("hero_menu");
    return;
  }
  note.textContent = CART.some(c => c.plus) ? T("cart_plus") : "";
  goBtn.textContent = T("checkout");
  lines.innerHTML = CART.map((c, i) =>
    `<div class="cart-line">
       <span class="cart-pic" data-film="${pictureOf(c.name)}" aria-hidden="true"></span>
       <div style="flex:1">${esc(N(c.name))}${c.combo ? ` (${T("combo")})` : ""}<br>${c.plus
         ? `<select class="size-pick" data-size="${i}" aria-label="${esc(T("size") + ": " + N(c.name))}"><option value="">${sizeName(c, false)} ${money(c.price)}</option><option value="1"${c.large ? " selected" : ""}>${sizeName(c, true)} ${money(LARGE_PRICE[c.name])}</option></select>`
         : `<small>${T("each", { p: money(c.price) })}</small>`}</div>
       <div class="qty"><button type="button" data-qty="${i}" data-d="-1" aria-label="${T("remove_one")}">&minus;</button>
         <strong style="margin:0 6px">${c.qty}</strong>
         <button type="button" data-qty="${i}" data-d="1" aria-label="${T("add_one")}">+</button></div>
       <div style="min-width:70px;text-align:right">${money(unit(c) * c.qty)}</div>
     </div>`).join("");
  totals.innerHTML = totalsHTML(subtotal(), 0);
}
function updateCheckoutTotals() {
  const delivery = fulfilment() === "delivery";
  document.getElementById("addr-row").classList.toggle("hidden", !delivery);
  document.getElementById("checkout-totals").innerHTML = totalsHTML(subtotal(), delivery ? DELIVERY_FEE : 0);
}

// ================= When the order should be ready =================
const READY_IN = { pickup: 20, delivery: 45 }, TIME_STEP = 15; // minutes
// The times left today, from now until closing. The restaurant takes no orders for another day, so this can be null.
function orderTimes(how = fulfilment()) {
  const { day, mins } = lexingtonNow(), wait = READY_IN[how], eve = (day + 6) % 7;
  const plan = (d, from, asap) => {
    const times = [];
    for (let m = Math.ceil((from + (asap ? 1 : 0)) / TIME_STEP) * TIME_STEP; m <= WEEK[d][1]; m += TIME_STEP) times.push(m);
    return { day: d, asap: asap ? from : null, times };
  };
  // After midnight, still open from the evening before
  if (WEEK[eve] && mins + 1440 < WEEK[eve][1]) return mins + 1440 + wait <= WEEK[eve][1] ? plan(eve, mins + 1440 + wait, true) : null;
  if (!WEEK[day]) return null;
  const open = mins >= WEEK[day][0], from = (open ? mins : WEEK[day][0]) + wait;
  return from <= WEEK[day][1] ? plan(day, from, open) : null;
}
// Why nothing can be ordered for today, or "" when it can. Empty too if hours.js has a mistake.
function shutText(how) {
  if (!WEEK || orderTimes(how)) return "";
  if (how === "delivery" && orderTimes("pickup")) return T("shut_delivery");
  const { open, text } = openStatus();
  return open ? T("shut_late") : T("shut_closed", { s: text });
}
// Fills in the times. Returns false when nothing can be ordered for today, and shows why instead of the form.
function renderTimes() {
  const box = document.getElementById("f-time"), note = document.getElementById("time-note"), shut = document.getElementById("shut-note");
  if (!WEEK || !note || !shut) return true; // a mistake in hours.js: keep the three simple choices
  const plan = orderTimes(), form = document.getElementById("checkout-form");
  form.classList.toggle("shut", !plan);
  form.classList.toggle("shut-all", !orderTimes("pickup"));
  shut.textContent = shutText(fulfilment());
  if (!plan) return false;
  const was = box.value, first = !box.selectedIndex;
  box.innerHTML = (plan.asap ? `<option value="asap" data-about="${plan.asap}">${T("when_asap")} (${T("when_about", { t: clock(plan.asap) })})</option>` : "") +
    `<optgroup label="${T("today")}">${plan.times.map(m => `<option value="${plan.day}-${m}">${clock(m)}</option>`).join("")}</optgroup>`;
  // Keep a time the guest picked. Otherwise offer the first one.
  if (!first && [...box.options].some(o => o.value === was)) box.value = was;
  note.textContent = T(plan.asap ? "when_ok" : "when_before");
  note.classList.toggle("notice", !plan.asap);
  return true;
}
// For the kitchen, always in English: "Tuesday 5:15 PM"
function whenText() {
  const box = document.getElementById("f-time"), pick = box.options[box.selectedIndex], [day, m] = box.value.split("-").map(Number);
  if (box.value === "asap") return "As soon as possible" + (pick.dataset.about ? ` (about ${clock(Number(pick.dataset.about), false, "en")})` : "");
  return box.value.includes("-") ? `${DAYS[(day + (m >= 1440 ? 1 : 0)) % 7]} ${clock(m, false, "en")}` : { "30": "In 30 minutes", "60": "In 1 hour" }[box.value];
}

// Order summary is written in English so the restaurant staff reads it the same way every time.
function orderText() {
  const delivery = fulfilment() === "delivery";
  const lines = ["GOLDEN WOK ORDER", `Type: ${delivery ? "Delivery" : "Pickup"}`, `Name: ${field("f-name")}`, `Phone: ${field("f-phone")}`];
  if (delivery) lines.push(`Address: ${field("f-addr")}`);
  lines.push(`When: ${whenText()}`, "", "Items:");
  CART.forEach(c => lines.push(`- ${c.qty} x ${lineText(c)} @ ${money(unit(c))} = ${money(unit(c) * c.qty)}`));
  lines.push("", `Subtotal: ${money(subtotal())}`);
  if (delivery) lines.push(`Delivery fee: ${money(DELIVERY_FEE)}`);
  lines.push(`Estimated total (before tax): ${money(subtotal() + (delivery ? DELIVERY_FEE : 0))}`);
  const notes = field("f-notes");
  if (notes) lines.push(`Notes: ${notes}`);
  return lines.join("\n");
}

// ================= Opening hours =================
// The hours themselves are in hours.js. Everything here is worked out from them.
const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
// "9:30 PM" or "21:30" to minutes after midnight
function minutes(text) {
  const m = /^\s*(\d{1,2})(?::(\d\d))?\s*([ap])?\.?m?\.?\s*$/i.exec(text);
  if (!m) return NaN;
  const h = m[3] ? Number(m[1]) % 12 + (/p/i.test(m[3]) ? 12 : 0) : Number(m[1]);
  return h > 24 || Number(m[2] || 0) > 59 ? NaN : h * 60 + Number(m[2] || 0);
}
// [opening, closing] for each day from Monday, or null when closed.
// If hours.js has a mistake, WEEK is null and the site asks guests to call, so it never shows wrong hours.
const WEEK = (() => {
  try {
    return DAYS.map(day => {
      const h = HOURS[day];
      if (h === null) return null;
      const open = minutes(h[0]), close = minutes(h[1]);
      if (isNaN(open) || isNaN(close) || open === close || h.length !== 2) throw new Error(day);
      return [open, close > open ? close : close + 1440]; // closing after midnight
    });
  } catch (err) {
    console.error("Check js/hours.js, there is a mistake in the hours:", err.message);
    return null;
  }
})();
// A time in the visitor's language. Short leaves out ":00" in English.
function clock(mins, short, lang = LANG) {
  const h = Math.floor(mins / 60) % 24, m = String(mins % 60).padStart(2, "0");
  if (lang === "en") return `${h % 12 || 12}${short && m === "00" ? "" : ":" + m} ${h < 12 ? "AM" : "PM"}`;
  return lang === "fr" ? `${h} h${m === "00" ? "" : " " + m}` : `${h}:${m}`;
}
function lexingtonNow() {
  const parts = new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", weekday: "long", hour: "numeric", minute: "numeric", hourCycle: "h23" }).formatToParts(new Date());
  const get = type => parts.find(p => p.type === type).value;
  return { day: DAYS.indexOf(get("weekday")), mins: Number(get("hour")) * 60 + Number(get("minute")) };
}
function openStatus() {
  const { day, mins } = lexingtonNow(), today = WEEK[day], before = WEEK[(day + 6) % 7];
  if (before && mins < before[1] - 1440) return { open: true, text: T("open_now", { t: clock(before[1]) }) };
  if (today && mins >= today[0] && mins < today[1]) return { open: true, text: T("open_now", { t: clock(today[1]) }) };
  if (today && mins < today[0]) return { open: false, text: T("closed_now", { t: clock(today[0], true) }) };
  let ahead = 1;
  while (ahead < 8 && !WEEK[(day + ahead) % 7]) ahead++;
  if (ahead === 8) return { open: false, text: T("closed") };
  const next = (day + ahead) % 7, name = T("day_" + DAYS[next].slice(0, 3).toLowerCase());
  const when = ahead === 1 ? T("tomorrow") : LANG === "es" ? "el " + name.toLowerCase() : LANG === "fr" ? name.toLowerCase() : name;
  return { open: false, text: T(today ? "closed_next" : "closed_today", { d: when, t: clock(WEEK[next][0], true) }) };
}
// "Order now and pick it up about 12:50 PM", or why it is not possible today
function readyText() {
  const plan = WEEK && orderTimes("pickup");
  if (!WEEK) return "";
  return !plan ? shutText("pickup") : plan.asap ? T("ready_now", { t: clock(plan.asap) }) : T("ready_first", { t: clock(plan.times[0]) });
}
function renderOpen() {
  document.querySelectorAll("[data-ready]").forEach(el => { el.textContent = readyText(); });
  document.querySelectorAll("[data-status]").forEach(el => {
    el.textContent = WEEK ? openStatus().text : T("hours_call");
    el.classList.toggle("is-open", !!WEEK && openStatus().open);
  });
  const pill = document.getElementById("open-pill");
  if (!pill) return;
  pill.classList.toggle("hidden", !WEEK);
  if (!WEEK) return;
  const { open, text } = openStatus();
  pill.classList.toggle("closed", !open);
  document.getElementById("open-text").textContent = text;
}
// Days with the same hours, together: "Tue–Thu & Sun 11 AM–9:30 PM · Fri–Sat 11 AM–10 PM · Closed Mon"
function hoursLine() {
  const short = T("days_short").split(" "), groups = new Map();
  WEEK.forEach((h, i) => { const key = String(h); groups.set(key, [...(groups.get(key) || []), i]); });
  const names = days => {
    const runs = [];
    days.forEach(d => { const run = runs[runs.length - 1]; if (run && run[1] === d - 1) run[1] = d; else runs.push([d, d]); });
    const list = runs.map(([a, b]) => a === b ? short[a] : short[a] + (LANG === "zh" ? "至" : "–") + short[b]);
    const and = { en: " & ", zh: "、", es: " y ", fr: " et " }[LANG], comma = LANG === "zh" ? "、" : ", ";
    return list.length > 1 ? list.slice(0, -1).join(comma) + and + list[list.length - 1] : list[0];
  };
  const open = [...groups].filter(([key]) => key !== "null").map(([, days]) => `${names(days)} ${WEEK[days[0]].map(t => clock(t, true)).join("–")}`);
  const closed = groups.get("null");
  if (closed) open.push(T("closed_days", { d: LANG === "fr" ? names(closed).toLowerCase() : names(closed) }));
  return open.join(" · ");
}
function renderHours() {
  document.querySelectorAll("[data-hours]").forEach(el => { el.textContent = WEEK ? hoursLine() : T("hours_call"); });
  document.querySelectorAll("[data-today]").forEach(el => {
    const h = WEEK && WEEK[lexingtonNow().day];
    el.textContent = !WEEK ? "" : T("today_hours", { h: h ? h.map(t => clock(t)).join(" – ") : T("closed") });
  });
  const table = document.getElementById("hours");
  if (!table) return;
  const today = lexingtonNow().day;
  table.innerHTML = WEEK ? WEEK.map((h, i) =>
    `<tr class="${i === today ? "today" : ""}"><td>${T("day_" + DAYS[i].slice(0, 3).toLowerCase())}</td><td>${h ? h.map(t => clock(t)).join(" – ") : T("closed")}</td></tr>`).join("")
    : `<tr><td>${T("hours_call")}</td></tr>`;
}
// Tell search engines the same hours
(function () {
  const tag = document.querySelector('script[type="application/ld+json"]');
  if (!tag || !WEEK) return;
  const time = m => `${String(Math.floor(m / 60) % 24).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
  const data = JSON.parse(tag.textContent);
  data.openingHoursSpecification = WEEK.flatMap((h, i) => h ? [{ "@type": "OpeningHoursSpecification", dayOfWeek: DAYS[i], opens: time(h[0]), closes: time(h[1]) }] : []);
  tag.textContent = JSON.stringify(data, null, 2);
})();

// ================= Language switch =================
function applyLang() {
  document.documentElement.lang = LANG;
  document.querySelectorAll("[data-i18n]").forEach(el => { el.textContent = T(el.dataset.i18n); });
  document.querySelectorAll("[data-i18n-label]").forEach(el => el.setAttribute("aria-label", T(el.dataset.i18nLabel)));
  document.querySelectorAll("[data-i18n-hint]").forEach(el => { el.placeholder = T(el.dataset.i18nHint); });
  document.querySelectorAll("[data-dish-name]").forEach(el => { el.textContent = N(el.dataset.dishName); });
  document.querySelectorAll(".lang button").forEach(b => {
    const on = b.dataset.lang === LANG;
    b.classList.toggle("active", on);
    b.setAttribute("aria-pressed", String(on));
  });
  document.querySelectorAll(".menu-tabs button").forEach(b => {
    const on = b.dataset.tab === CURRENT_TAB;
    b.classList.toggle("active", on);
    b.setAttribute("aria-pressed", String(on));
  });
  // Only the home page has translated titles. Other pages keep their own title.
  if (document.querySelector(".hero")) {
    document.title = LANG === "zh" ? "金镬中餐 Golden Wok | 列克星敦" : LANG === "es" ? "Golden Wok | Restaurante chino | Lexington, KY" : "Golden Wok | Chinese Restaurant | Lexington, KY";
  }
  // Each renderer only applies on the pages that contain its section.
  [renderMenu, renderPopular, renderHours, renderOpen, updateCart].forEach(fn => { try { fn(); } catch (err) { /* section not on this page */ } });
  const cm = document.getElementById("checkout-modal");
  if (cm && cm.classList.contains("open")) renderCheckout();
  document.dispatchEvent(new Event("langchange"));
}
// ================= Header: page links on phones and tablets =================
(function () {
  const root = document.documentElement, btn = document.getElementById("nav-btn"), panel = document.getElementById("nav-panel");
  const show = open => { root.classList.toggle("nav-open", open); btn.setAttribute("aria-expanded", String(open)); };
  const isOpen = () => root.classList.contains("nav-open");
  btn.addEventListener("click", () => show(!isOpen()));
  panel.addEventListener("click", e => { if (e.target.closest("a")) show(false); });
  document.addEventListener("click", e => { if (isOpen() && !e.target.closest("#nav-panel, #nav-btn")) show(false); });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && isOpen()) { show(false); btn.focus(); } });

  // Mark the page being viewed. Contact is a part of the Visit page.
  const mark = () => {
    const page = location.pathname.split("/").pop() || "index.html", links = [...document.querySelectorAll("header.site nav a")];
    const here = links.find(a => a.getAttribute("href") === page + location.hash) || links.find(a => a.getAttribute("href") === page);
    links.forEach(a => { if (a === here) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); });
  };
  mark();
  window.addEventListener("hashchange", mark);
  // Arriving from another page lands on the right section at once. Links within a page still glide.
  window.addEventListener("load", () => setTimeout(() => root.classList.add("glide"), 300));

  // On phones the header slides away while scrolling down and comes back on the way up
  const phone = window.matchMedia("(max-width: 640px)");
  let last = window.scrollY;
  window.addEventListener("scroll", () => {
    const y = Math.max(0, window.scrollY);
    if (Math.abs(y - last) < 8) return;
    root.classList.toggle("head-away", phone.matches && y > last && y > 140 && !isOpen());
    last = y;
  }, { passive: true });
})();

document.querySelectorAll(".lang button").forEach(b => b.addEventListener("click", () => {
  LANG = b.dataset.lang;
  try { localStorage.setItem("gw_lang", LANG); } catch (_) { /* storage is blocked */ }
  applyLang();
}));

// ================= Events =================
document.querySelectorAll(".menu-tabs button").forEach(btn => {
  btn.addEventListener("click", () => {
    CURRENT_TAB = btn.dataset.tab;
    document.getElementById("menu-search").value = "";
    applyLang();
    menuTop();
  });
});
if (document.getElementById("menu-grid")) document.getElementById("menu-grid").addEventListener("click", e => {
  const btn = e.target.closest(".add-btn");
  if (btn) addItem(ITEMS[btn.dataset.idx]);
});
document.querySelectorAll("[data-add]").forEach(b => b.addEventListener("click", () => addItem(dishByName(b.dataset.add))));
if (document.getElementById("menu-search")) {
  const box = document.getElementById("menu-search");
  box.addEventListener("input", () => {
    if (CURRENT_TAB !== "all") { CURRENT_TAB = "all"; applyLang(); } else findDishes();
    menuTop();
  });
  box.addEventListener("keydown", e => { if (e.key === "Enter") box.blur(); });
  document.getElementById("find-clear").addEventListener("click", () => { box.value = ""; findDishes(); menuTop(); box.focus(); });
  // The home page links straight to a dish
  const link = new URLSearchParams(location.search), dish = link.get("dish") || link.get("show"); // ?dish= also opens its window
  if (dish) window.addEventListener("load", () => setTimeout(() => { showDish(dish); if (link.has("dish") && window.openDish) setTimeout(openDish, 1500, dish); }, 250));
}
document.getElementById("cart-open").addEventListener("click", () => openModal("cart-modal"));
document.getElementById("cart-lines").addEventListener("click", e => {
  const btn = e.target.closest("[data-qty]");
  if (btn) changeQty(Number(btn.dataset.qty), Number(btn.dataset.d));
});
document.querySelectorAll("[data-close]").forEach(btn => btn.addEventListener("click", () => closeModal(btn.dataset.close)));
document.querySelectorAll(".overlay").forEach(o => o.addEventListener("click", e => { if (e.target === o) closeModal(o.id); }));
document.addEventListener("keydown", e => {
  if (e.key !== "Escape") return;
  document.querySelectorAll(".overlay.open").forEach(o => closeModal(o.id));
});
document.getElementById("cart-lines").addEventListener("change", e => {
  if (e.target.dataset.size) setSize(Number(e.target.dataset.size), e.target.value === "1");
});
document.getElementById("go-checkout").addEventListener("click", () => {
  closeModal("cart-modal");
  if (!CART.length) { // Empty cart: go to the menu
    const menu = document.getElementById("menu");
    if (menu) menu.scrollIntoView({ behavior: "smooth" }); else location.href = "menu.html";
    return;
  }
  openCheckout();
});
function openCheckout() {
  document.getElementById("checkout-form").hidden = false;
  document.getElementById("thanks").classList.add("hidden");
  document.getElementById("form-error").style.display = "none";
  renderCheckout();
  openModal("checkout-modal");
  document.getElementById("checkout-modal").scrollTop = 0;
}
function renderCheckout() {
  const items = document.getElementById("co-items");
  if (items) items.textContent = listItems(CART, 3);
  renderTimes();
  updateCheckoutTotals();
}
document.addEventListener("click", e => { if (e.target.id === "co-change") { closeModal("checkout-modal"); openModal("cart-modal"); } });
document.querySelectorAll('input[name="fulfil"]').forEach(r => r.addEventListener("change", () => { renderTimes(); updateCheckoutTotals(); }));
document.getElementById("checkout-form").addEventListener("submit", async e => {
  e.preventDefault();
  const err = document.getElementById("form-error");
  const delivery = fulfilment() === "delivery", when = document.getElementById("f-time"), was = when.value;
  if (!renderTimes()) { err.style.display = "none"; document.getElementById("checkout-modal").scrollTop = 0; return; } // the form may have been open for a while
  let msg = "";
  if (!field("f-name")) msg = T("err_name");
  else if (!/^[\d\s()+-]{7,}$/.test(field("f-phone"))) msg = T("err_phone");
  else if (delivery && !field("f-addr")) msg = T("err_addr");
  else if (delivery && subtotal() < DELIVERY_MIN) msg = T("err_min", { min: money(DELIVERY_MIN), more: money(DELIVERY_MIN - subtotal()) });
  else if (when.value !== was) msg = T("err_time");
  if (msg) { err.textContent = msg; err.style.display = "block"; return; }
  err.style.display = "none";
  const text = orderText();
  saveLast();
  document.getElementById("order-text").value = text;
  document.getElementById("checkout-form").hidden = true;
  document.getElementById("thanks").classList.remove("hidden");
  const status = document.getElementById("copy-status");
  try {
    await navigator.clipboard.writeText(text);
    status.textContent = T("copied");
  } catch (_) {
    status.textContent = T("copy_manual");
  }
});

document.getElementById("pay-link").addEventListener("click", async () => {
  const text = document.getElementById("order-text").value;
  const status = document.getElementById("copy-status");
  try {
    await navigator.clipboard.writeText(text);
    status.textContent = T("copied");
  } catch (_) {
    status.textContent = T("copy_manual");
  }
});

// Year, add-to-cart feedback, open badge refresh
document.getElementById("year").textContent = new Date().getFullYear();
if (document.getElementById("menu-grid")) document.getElementById("menu-grid").addEventListener("click", e => {
  if (!e.target.closest(".add-btn")) return;
  document.getElementById("cart-count").animate([{ transform: "scale(1)" }, { transform: "scale(1.6)" }, { transform: "scale(1)" }], { duration: 400, easing: "ease-out" });
});
setInterval(() => {
  renderOpen();
  renderHours();
  if (document.getElementById("checkout-modal").classList.contains("open")) renderTimes();
}, 60000);

// Language strings only: the 3D/tilt and reveal effects are not touched here.
applyLang();

(function () {
  var TIP_STATE = { mode: 'pct', pct: 20 };
  function currentTip() {
    if (TIP_STATE.mode === 'custom') return Math.max(0, parseFloat(document.getElementById('tip-custom').value) || 0);
    return subtotal() * TIP_STATE.pct / 100;
  }
  function tipLabel() { return TIP_STATE.mode === 'custom' ? '' : ' (' + TIP_STATE.pct + '%)'; }
  updateCheckoutTotals = function () {
    var delivery = fulfilment() === "delivery";
    document.getElementById("addr-row").classList.toggle("hidden", !delivery);
    var sub = subtotal(), fee = delivery ? DELIVERY_FEE : 0, tip = currentTip();
    document.getElementById("checkout-totals").innerHTML =
      '<div><span>' + T("subtotal") + '</span><span>' + money(sub) + '</span></div>' +
      (fee ? '<div><span>' + T("delivery_fee") + '</span><span>' + money(fee) + '</span></div>' : '') +
      '<div><span>' + T("tip_amount") + tipLabel() + '</span><span>' + money(tip) + '</span></div>' +
      '<div class="grand"><span>' + T("est_total") + '</span><span>' + money(sub + fee + tip) + '</span></div>';
  };
  orderText = function () {
    var delivery = fulfilment() === "delivery";
    var sub = subtotal(), fee = delivery ? DELIVERY_FEE : 0, tip = currentTip();
    var lines = ["GOLDEN WOK ORDER", "Type: " + (delivery ? "Delivery" : "Pickup"), "Name: " + field("f-name"), "Phone: " + field("f-phone")];
    if (delivery) lines.push("Address: " + field("f-addr"));
    lines.push("When: " + whenText(), "", "Items:");
    CART.forEach(function (c) { lines.push("- " + c.qty + " x " + lineText(c) + " @ " + money(unit(c)) + " = " + money(unit(c) * c.qty)); });
    lines.push("", "Subtotal: " + money(sub));
    if (delivery) lines.push("Delivery fee: " + money(DELIVERY_FEE));
    lines.push("Tip" + (TIP_STATE.mode === 'custom' ? ' (custom)' : ' (' + TIP_STATE.pct + '%)') + ": " + money(tip));
    lines.push("Estimated total (before tax): " + money(sub + fee + tip));
    lines.push("Payment: " + (document.querySelector('input[name="paym"]:checked').value === "online" ? "Online (secure checkout)" : "At " + (delivery ? "delivery" : "pickup") + " (card or cash)"));
    var notes = field("f-notes");
    if (notes) lines.push("Notes: " + notes);
    return lines.join("\n");
  };
  document.querySelectorAll('input[name="tip"]').forEach(function (r) {
    r.addEventListener('change', function () {
      var isCustom = r.value === 'custom';
      TIP_STATE.mode = isCustom ? 'custom' : 'pct';
      if (!isCustom) TIP_STATE.pct = Number(r.value);
      document.getElementById('tip-custom-row').classList.toggle('hidden', !isCustom);
      updateCheckoutTotals();
    });
  });
  document.getElementById('tip-custom').addEventListener('input', updateCheckoutTotals);
})();
(function () {
  function orderNow(e) {
    if (e) e.preventDefault();
    if (CART.length) {
      openCheckout();
    } else {
      var mm = document.getElementById('menu'); if (mm) mm.scrollIntoView({ behavior: 'smooth' }); else location.href = 'menu.html';
    }
  }
  document.querySelectorAll('a[href^="https://www.goldenwoklexington.com/menu"]:not(#pay-link)').forEach(function (a) {
    a.addEventListener('click', orderNow);
  });
})();
// Order Online buttons never leave the page: capture-phase handler runs before any other click handling.
document.addEventListener('click', function (e) {
  var a = e.target.closest && e.target.closest('a[href*="goldenwoklexington.com/menu"]:not(#pay-link)');
  if (!a) return;
  e.preventDefault();
  e.stopImmediatePropagation();
  if (CART.length && a.closest('.mobile-bar')) {
    openModal('cart-modal');
  } else if (typeof CART !== 'undefined' && CART.length && typeof openModal === 'function') {
    openModal('checkout-modal');
    if (typeof updateCheckoutTotals === 'function') updateCheckoutTotals();
  } else {
    var m = document.getElementById('menu');
    if (m) m.scrollIntoView({ behavior: 'smooth' }); else location.href = 'menu.html';
  }
}, true);
(function () {
  var YEARS = {
    Rat: '1960, 1972, 1984, 1996, 2008, 2020',
    Ox: '1961, 1973, 1985, 1997, 2009, 2021',
    Tiger: '1962, 1974, 1986, 1998, 2010, 2022',
    Rabbit: '1963, 1975, 1987, 1999, 2011, 2023',
    Dragon: '1964, 1976, 1988, 2000, 2012, 2024',
    Snake: '1965, 1977, 1989, 2001, 2013, 2025',
    Horse: '1966, 1978, 1990, 2002, 2014, 2026',
    Goat: '1967, 1979, 1991, 2003, 2015, 2027',
    Monkey: '1968, 1980, 1992, 2004, 2016, 2028',
    Rooster: '1969, 1981, 1993, 2005, 2017, 2029',
    Dog: '1970, 1982, 1994, 2006, 2018, 2030',
    Pig: '1971, 1983, 1995, 2007, 2019, 2031'
  };
  var DESC = {
    Rat: 'Clever, quick-witted and resourceful. First in the zodiac, linked to wealth and good beginnings.',
    Ox: 'Diligent, dependable and patient. Rewards hard work, steady effort and honesty.',
    Tiger: 'Brave, confident and energetic. Stands for courage, leadership and bold action.',
    Rabbit: 'Gentle, kind and cautious. Associated with peace, harmony and good fortune.',
    Dragon: 'Powerful, ambitious and charismatic. The most auspicious sign, tied to success and luck.',
    Snake: 'Wise, graceful and intuitive. Stands for insight, reflection and quiet strength.',
    Horse: 'Free-spirited, energetic and independent. 2026 favors movement, drive and new paths.',
    Goat: 'Calm, creative and compassionate. 2027 brings a gentler year of art, harmony and care.',
    Monkey: 'Playful, curious and inventive. Known for quick thinking and clever problem-solving.',
    Rooster: 'Observant, hardworking and confident. Values honesty, precision and taking pride in your work.',
    Dog: 'Loyal, honest and fair. Represents friendship, trust and protecting those you love.',
    Pig: 'Generous, sincere and compassionate. A sign of abundance, comfort and good fortune.'
  };
  // Names and traits in the other languages: [Chinese, Spanish, French]
  var NAMES = {
    "Rat": ["鼠", "Rata", "Rat"],
    "Ox": ["牛", "Buey", "Bœuf"],
    "Tiger": ["虎", "Tigre", "Tigre"],
    "Rabbit": ["兔", "Conejo", "Lapin"],
    "Dragon": ["龙", "Dragón", "Dragon"],
    "Snake": ["蛇", "Serpiente", "Serpent"],
    "Horse": ["马", "Caballo", "Cheval"],
    "Goat": ["羊", "Cabra", "Chèvre"],
    "Monkey": ["猴", "Mono", "Singe"],
    "Rooster": ["鸡", "Gallo", "Coq"],
    "Dog": ["狗", "Perro", "Chien"],
    "Pig": ["猪", "Cerdo", "Cochon"]
  };
  var TRAITS = {
    "Rat": ["机敏灵活，象征好的开始。", "Ingeniosa y hábil. Símbolo de buenos comienzos.", "Vif et débrouillard. Signe des bons débuts."],
    "Ox": ["踏实可靠，耕耘必有收获。", "Paciente y confiable. El esfuerzo constante rinde.", "Patient et fiable. L'effort régulier paie."],
    "Tiger": ["勇敢自信，敢作敢为。", "Valiente y seguro. Hecho para lo audaz.", "Brave et sûr de lui. Fait pour l'audace."],
    "Rabbit": ["温和谨慎，带来平安与好运。", "Amable y prudente. Trae paz y buena fortuna.", "Doux et prudent. Porteur de paix et de chance."],
    "Dragon": ["志向远大，魅力十足，最为吉祥。", "Ambicioso y magnético. El signo más afortunado.", "Ambitieux et magnétique. Le signe le plus chanceux."],
    "Snake": ["睿智优雅，直觉敏锐。", "Sabia y elegante. Confía en su intuición.", "Sage et gracieux. Suit son intuition."],
    "Horse": ["自由奔放，活力充沛，永不停步。", "Libre y lleno de energía. Siempre en marcha.", "Libre et plein d'énergie. Toujours en mouvement."],
    "Goat": ["平和善良，富有创意，凝聚人心。", "Tranquila, creativa y amable. Une a la gente.", "Calme, créative et bienveillante. Rassemble."],
    "Monkey": ["顽皮聪慧，点子无穷。", "Juguetón e ingenioso. Lo resuelve todo.", "Joueur et inventif. Résout tout."],
    "Rooster": ["细心勤奋，精益求精。", "Observador y trabajador. Cuida los detalles.", "Observateur et travailleur. Fier des détails."],
    "Dog": ["忠诚正直，一生挚友。", "Leal y justo. Un amigo para siempre.", "Loyal et juste. Un ami pour la vie."],
    "Pig": ["慷慨真诚，最爱满桌佳肴。", "Generoso y sincero. Ama la mesa llena.", "Généreux et sincère. Aime les tables bien garnies."]
  };
  var signs = document.querySelectorAll('.zodiac-item');
  if (!signs.length) return;
  var chosen = document.querySelector('.zodiac-item.current') || signs[0];
  var detail = document.createElement('div');
  detail.className = 'zodiac-detail card';
  detail.setAttribute('aria-live', 'polite');
  chosen.parentNode.after(detail);
  function choose(el) {
    chosen = el;
    signs.forEach(function (x) { x.classList.toggle('chosen', x === el); });
    detail.innerHTML = '<h3></h3><p></p><p></p>';
    detail.children[0].textContent = el.querySelector('.cn').textContent + ' ' + el.querySelector('.en').textContent;
    detail.children[1].textContent = el.dataset.desc;
    detail.children[2].textContent = el.dataset.label + el.dataset.years;
  }
  signs.forEach(function (el) {
    el.dataset.sign = el.querySelector('.en').textContent.trim(); el.setAttribute('tabindex', '0');
    el.addEventListener('click', function () { choose(el); });
  });
  function render() {
    var i = ['zh', 'es', 'fr'].indexOf(LANG);
    signs.forEach(function (el) {
      var k = el.dataset.sign;
      el.querySelector('.en').textContent = i < 0 ? k : NAMES[k][i];
      el.dataset.label = T('zod_years'); el.dataset.years = YEARS[k]; el.dataset.desc = i < 0 ? DESC[k] : TRAITS[k][i];
    });
    choose(chosen);
  }
  render();
  document.addEventListener('langchange', render);
})();
(function () {
  // Set this to your Cloudflare Worker URL after deploying (see backend/chat-worker.js).
  var ENDPOINT = 'https://golden-wok-chat.david-juni-works.workers.dev/chat';
  var fab = document.getElementById('chat-fab');
  var panel = document.getElementById('chat-panel');
  var log = document.getElementById('chat-log');
  var form = document.getElementById('chat-form');
  var input = document.getElementById('chat-input');
  var history = [];
  var greeted = false;

  function add(role, text) {
    var d = document.createElement('div');
    d.className = 'chat-msg ' + role;
    d.textContent = text;
    log.appendChild(d);
    log.scrollTop = log.scrollHeight;
    return d;
  }
  function open() {
    panel.hidden = false;
    if (!greeted) {
      greeted = true;
      add('bot', T('chat_hi'));
    }
    input.focus();
  }
  fab.addEventListener('click', function () { panel.hidden ? open() : (panel.hidden = true); });
  document.querySelectorAll('[data-open-chat]').forEach(function (b) { b.addEventListener('click', open); });
  document.getElementById('chat-close').addEventListener('click', function () { panel.hidden = true; });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var text = input.value.trim();
    if (!text) return;
    input.value = '';
    add('user', text);
    history.push({ role: 'user', content: text });
    var pending = add('bot', '...');
    fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages: history.slice(-12) })
    }).then(function (r) { return r.json(); }).then(function (j) {
      var reply = (j && j.reply) ? j.reply : T('chat_no_answer');
      pending.textContent = reply;
      history.push({ role: 'assistant', content: reply });
    }).catch(function () {
      pending.textContent = T('chat_down');
      history.pop();
    });
  });
})();
(function () {
  // Embedded Google Map above the directions card. Browsers on the live site show the map; some preview sandboxes block it.
  var card = document.querySelector('.map-link');
  if (!card || document.querySelector('.gw-map')) return;
  var f = document.createElement('iframe');
  f.className = 'gw-map';
  f.src = 'https://www.google.com/maps?q=3101+Richmond+Road+Suite+302+Lexington+KY+40509&output=embed';
  f.title = 'Golden Wok location on Google Maps';
  f.loading = 'lazy';
  f.referrerPolicy = 'no-referrer-when-downgrade';
  f.style.cssText = 'width:100%;height:340px;border:0;border-radius:14px;box-shadow:0 14px 36px rgba(60,30,10,.12);margin-bottom:16px;display:block;';
  card.parentNode.insertBefore(f, card);
})();
(function () {
  // Lunar New Year dates. The countdown moves on to the next one by itself.
  var NEW_YEARS = [
    ['2027-02-06', ['Goat', '羊', 'Cabra', 'Chèvre']], ['2028-01-26', ['Monkey', '猴', 'Mono', 'Singe']], ['2029-02-13', ['Rooster', '鸡', 'Gallo', 'Coq']],
    ['2030-02-03', ['Dog', '狗', 'Perro', 'Chien']], ['2031-01-23', ['Pig', '猪', 'Cerdo', 'Cochon']], ['2032-02-11', ['Rat', '鼠', 'Rata', 'Rat']]
  ];
  var el = document.getElementById('lny-days');
  function countdown() {
    if (!el) return;
    var today = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/New_York' }).format(new Date());
    var next = NEW_YEARS.find(function (y) { return y[0] >= today; });
    if (!next) { document.getElementById('lny').hidden = true; return; }
    var days = Math.round((Date.parse(next[0]) - Date.parse(today)) / 86400000);
    el.textContent = days ? days + ' ' : '';
    document.getElementById('lny-until').textContent = T(days ? 'lny_until' : 'lny_today', { y: next[0].slice(0, 4) });
    document.getElementById('lny-date').textContent = T('lny_year', {
      date: new Intl.DateTimeFormat(LANG, { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' }).format(new Date(next[0])),
      a: next[1][['en', 'zh', 'es', 'fr'].indexOf(LANG)]
    });
  }
  countdown();
  document.addEventListener('langchange', countdown);
  var F = [
    'A good meal shared with good company is worth more than gold.',
    'Your next adventure begins with a single bite.',
    'Patience brings the best flavors, just as the wok rewards a careful cook.',
    'Good fortune is closer than you think. Dinner is on its way.',
    'A generous heart brings happiness to every table.',
    'The year ahead favors bold flavors and new friends.',
    'Something delicious is waiting for you this week.',
    'Luck follows those who share their table.'
  ];
  var MORE = {
    zh: ["与良友共餐，胜过黄金。", "下一段旅程，从第一口开始。", "耐心，成就最好的味道。", "好运比你想的更近，晚餐也是。", "乐于分享的人，自有好运相随。", "这一周，有美味在等你。"],
    es: ["Una comida en buena compañía vale más que el oro.", "Su próxima aventura empieza con un bocado.", "La paciencia trae los mejores sabores.", "La buena fortuna está más cerca de lo que cree. La cena también.", "La suerte sigue a quien comparte su mesa.", "Algo delicioso le espera esta semana."],
    fr: ["Un repas en bonne compagnie vaut plus que l'or.", "Votre prochaine aventure commence par une bouchée.", "La patience donne les meilleures saveurs.", "La chance est plus proche que vous ne pensez. Le dîner aussi.", "La chance suit ceux qui partagent leur table.", "Quelque chose de délicieux vous attend cette semaine."]
  };
  var btn = document.getElementById('cookie');
  var out = document.getElementById('fortune-text');
  if (!btn || !out) return;
  btn.addEventListener('click', function () {
    document.getElementById('lny-cookie').classList.add('cracked');
    var list = MORE[LANG] || F;
    out.textContent = list[Math.floor(Math.random() * list.length)];
    out.style.animation = 'none';
    void out.offsetWidth;
    out.style.animation = '';
  });
})();
(function () {
  var hero = document.querySelector('.hero');
  if (!hero || !window.matchMedia('(hover: hover)').matches) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var orbit = hero.querySelector('.orbit3d');
  var items = hero.querySelectorAll('.lantern, .spark');
  hero.addEventListener('pointermove', function (e) {
    var r = hero.getBoundingClientRect();
    var x = (e.clientX - r.left) / r.width - 0.5;
    var y = (e.clientY - r.top) / r.height - 0.5;
    if (orbit) orbit.style.translate = (x * 60) + 'px ' + (y * 40) + 'px';
    items.forEach(function (el) {
      var b = el.getBoundingClientRect();
      var dx = (b.left + b.width / 2) - e.clientX;
      var dy = (b.top + b.height / 2) - e.clientY;
      var d = Math.sqrt(dx * dx + dy * dy) || 1;
      var push = Math.max(0, 160 - d) * 0.45;
      el.style.translate = (dx / d * push) + 'px ' + (dy / d * push) + 'px';
    });
  });
  hero.addEventListener('pointerleave', function () {
    if (orbit) orbit.style.translate = '0px 0px';
    items.forEach(function (el) { el.style.translate = '0px 0px'; });
  });
})();

// ================= More motion (skipped for visitors who ask for reduced motion) =================
(function () {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  // 1. Sections and cards fade up as they scroll into view, in a short stagger.
  var REVEAL = '.section-title, .lead, .fav-card, .how-grid > div, .faq details, .map-link, .acc-card, .promo, .gallery .tile, .trust-row > div';
  var targets = Array.prototype.slice.call(document.querySelectorAll(REVEAL));
  if ('IntersectionObserver' in window && targets.length) {
    document.documentElement.classList.add('js-motion');
    targets.forEach(function (el, i) {
      el.classList.add('reveal-target');
      el.style.setProperty('--d', ((i % 4) * 0.08) + 's');
    });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    targets.forEach(function (el) { io.observe(el); });
  }

  // 2. Adding an item sends a gold dot from the + button toward the cart.
  document.addEventListener('click', function (e) {
    var add = e.target.closest && e.target.closest('.add-btn, .fav-add');
    var cartBtn = document.getElementById('cart-open');
    if (cartBtn && document.documentElement.classList.contains('head-away')) cartBtn = document.querySelector('.mobile-bar a + a');
    if (!add || !cartBtn) return;
    var from = add.getBoundingClientRect(), to = cartBtn.getBoundingClientRect();
    var fx = from.left + from.width / 2, fy = from.top + from.height / 2;
    var dx = (to.left + to.width / 2) - fx, dy = (to.top + to.height / 2) - fy;
    var dot = document.createElement('span');
    dot.className = 'fly-dot';
    dot.style.left = fx + 'px';
    dot.style.top = fy + 'px';
    document.body.appendChild(dot);
    var anim = dot.animate([
      { transform: 'translate(0px, 0px) scale(1)', opacity: 1 },
      { transform: 'translate(' + (dx * 0.5) + 'px, ' + (dy * 0.5 - 70) + 'px) scale(1.15)', opacity: 1, offset: 0.45 },
      { transform: 'translate(' + dx + 'px, ' + dy + 'px) scale(.35)', opacity: 0.3 }
    ], { duration: 700, easing: 'cubic-bezier(.4,0,.2,1)' });
    anim.onfinish = function () { dot.remove(); };
  });
})();
