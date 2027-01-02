// English landing pages, for people in Egypt who search in English ("POS system", "cafe system"…).
// tools/build-solutions.mjs turns each entry into <slug>.html (lang="en", left to right).
// ar: the matching Arabic page — the two are linked with hreflang.
// Only promise features that really exist (see assets/js/features.js). No prices.
export const SOLUTIONS_EN = [
  {
    slug: 'pos-system-egypt', ar: 'cashier-program', product: 'bexa', keyword: 'POS system', sub: 'For all kinds of shops',
    title: 'POS System in Egypt for Shops & Retail | Bexa POS',
    description: 'Arabic POS system for shops in Egypt: barcode sales, inventory, accounting, shifts and an owner mobile app. Works offline on Windows. Free 7-day trial.',
    h1: 'POS system for shops in Egypt<br><em>Sales, stock and accounts in one place.</em>',
    lead: 'Bexa POS is a cashier and inventory system made in Egypt, with a fully Arabic interface. It runs on your own computer without internet, prints thermal or A4 invoices, and lets you follow the shop from your phone.',
    features: [
      ['store', 'Fast barcode sales', 'Scan, search by name or tap a colour-coded grid, and hold an invoice while you serve the next customer.'],
      ['card', 'Every payment method', 'Cash, card, Vodafone Cash, InstaPay, credit, or one invoice split across several methods.'],
      ['package', 'Inventory and purchasing', 'Supplier invoices update stock automatically, with low-stock alerts and barcode stock counts.'],
      ['chart', 'Profit and reports', '14 financial reports with Excel export: sales, profit and loss, stock value, debts and more.'],
      ['wifioff', 'Works without internet', 'Sales, stock and accounts stay on your computer. Internet is only needed for the owner app and linked branches.'],
      ['phone', 'Owner mobile app', 'Follow sales, stock and all your branches from anywhere.']
    ],
    faq: [
      ['Does the POS system work without internet?', 'Yes. Sales, inventory and accounting run on your own computer. Internet is only needed for the owner app and for linking branches.'],
      ['Which hardware does it support?', 'USB or wireless barcode scanners, 80 mm and 58 mm thermal printers, A4 printers, label printers, scale barcodes and cash drawers. It runs on Windows 10 and 11.'],
      ['Is the interface in Arabic?', 'Yes, Bexa POS is fully Arabic, so your cashiers can use it from day one.'],
      ['Can I try it before buying?', 'Yes. Download the trial and use every feature for 7 days. After activation you continue with the same data.']
    ]
  },
  {
    slug: 'supermarket-pos-system', ar: 'supermarket-pos', product: 'bexa', keyword: 'Supermarket system', sub: 'Supermarkets and groceries',
    title: 'Supermarket POS System in Egypt | Bexa POS',
    description: 'Supermarket and grocery system in Egypt: fast barcode checkout, scale barcodes, expiry dates, wholesale and retail prices, several cashiers. Free 7-day trial.',
    h1: 'Supermarket POS system<br><em>Shorter queues, fewer empty shelves.</em>',
    lead: 'Bexa POS handles thousands of items and busy checkouts: barcode and scale items, expiry dates, purchase suggestions, and several cashiers working on the same live data.',
    features: [
      ['tag', 'Scale items', 'Reads the weight from the scale barcode, or enter it by hand.'],
      ['zap', 'Several cashiers', 'Every checkout works on the same live data. Link a device with a 6-digit code.'],
      ['clock', 'Batch and expiry dates', 'Record the batch number and expiry date with every delivery.'],
      ['layers', 'Cartons and pieces', 'Each selling unit has its own price and barcode.'],
      ['card', 'Wholesale and retail', 'Two price levels for the same item, chosen at checkout.'],
      ['cpu', 'Reorder suggestions', 'See what to order, and how much, before an item runs out.']
    ],
    faq: [
      ['Does it read scale barcodes?', 'Yes. It reads the weight and price from the scale label, or you can type the weight.'],
      ['Can several cashiers work at the same time?', 'Yes. All checkouts share the same data in real time.'],
      ['Does it track expiry dates?', 'Yes. You record the batch number and expiry date with each delivery.'],
      ['Can I import my items from Excel?', 'Yes. Import your items from a file and change prices in bulk.']
    ]
  },
  {
    slug: 'restaurant-pos-system', ar: 'restaurant-system', product: 'foodexa', keyword: 'Restaurant POS', sub: 'Dine-in, takeaway and delivery',
    title: 'Restaurant POS System in Egypt with QR Menu | Foodexa',
    description: 'Restaurant system in Egypt: dine-in, takeaway and delivery, kitchen printing, QR menu ordering, waiter app, recipes and food cost. Free 7-day trial.',
    h1: 'Restaurant POS system<br><em>From the table to the kitchen to the bill.</em>',
    lead: 'Foodexa runs dine-in, takeaway and delivery from one screen. Orders print in the right kitchen section, guests can order from the QR code on the table, and waiters take orders on their phones.',
    features: [
      ['utensils', 'Dine-in, takeaway, delivery', 'Every order type from the same cashier screen.'],
      ['qr', 'QR menu ordering', 'Guests see the menu with photos and order from the table. The cashier approves with one tap.'],
      ['phone', 'Waiter app', 'Waiters handle their tables and send orders from their phones.'],
      ['printer', 'Kitchen printing', 'Each section gets its own tickets on its own printer.'],
      ['package', 'Recipes and food cost', 'Ingredients are deducted from stock with every dish sold.'],
      ['truck', 'Delivery board', 'Follow orders stage by stage and settle accounts with your drivers.']
    ],
    faq: [
      ['Can guests order from a QR code?', 'Yes. They scan the code on the table and order in the browser, with no app to install. The cashier approves the order.'],
      ['Is there an app for waiters?', 'Yes. Each waiter sees their own tables and sends orders from a phone.'],
      ['Does it calculate food cost?', 'Yes. Recipes deduct ingredients from stock, and there is a food cost report.'],
      ['Can I try it for free?', 'Yes. Download the trial and use every feature for 7 days.']
    ]
  },
  {
    slug: 'cafe-pos-system', ar: 'cafe-pos', product: 'foodexa', keyword: 'Cafe system', sub: 'Cafes and lounges',
    title: 'Cafe POS System in Egypt | Foodexa Coffee Shop System',
    description: 'Cafe and coffee shop system in Egypt: table timers, QR menu, waiter call, drink sizes and extras, shifts, and an owner app. Free 7-day trial.',
    h1: 'Cafe POS system<br><em>Every table under control.</em>',
    lead: 'Foodexa is built for cafes and lounges: tables that stay open for hours, drinks with sizes and extras, and guests who call the waiter from their phones.',
    features: [
      ['clock', 'Table timers', 'Every table shows its time and its open order.'],
      ['qr', 'QR menu', 'A menu with photos that guests can order from.'],
      ['bell', 'Waiter call', 'Guests call the waiter from their phone.'],
      ['layers', 'Sizes and extras', 'Each drink has its own sizes and extras, with their prices.'],
      ['card', 'Shifts and cash count', 'Opening balance, and a cash count when the shift closes.'],
      ['phone', 'Owner app', 'Follow sales and open shifts from anywhere.']
    ],
    faq: [
      ['Is there a timer for tables?', 'Yes. Each table has a timer that starts when it is opened.'],
      ['Can guests call the waiter from their phone?', 'Yes, from the QR menu on the table. The call reaches the waiter app.'],
      ['Does it handle drink sizes and extras?', 'Yes. They show on the order, the preparation ticket and the bill.'],
      ['Can I follow the cafe while I am away?', 'Yes. The owner app shows sales and open shifts live.']
    ]
  },
  {
    slug: 'online-store-egypt', ar: 'storexa', product: 'storexa', keyword: 'Online store', sub: 'Sell online in Egypt',
    title: 'Create an Online Store in Egypt | Storexa',
    description: 'Create an online store in Egypt without coding: cash on delivery, InstaPay, shipping rates per governorate and WhatsApp order confirmation. Free trial.',
    h1: 'Create your online store in Egypt<br><em>No coding needed.</em>',
    lead: 'Storexa gives you a complete Arabic online store with your own branding. Customers browse, order and pay on delivery or by InstaPay, and you manage everything from your phone.',
    features: [
      ['palette', 'Ready-made designs', 'Pick a design for your type of business and change it at any time.'],
      ['truck', 'Cash on delivery', 'Set your own shipping rate for every governorate.'],
      ['card', 'InstaPay and wallets', 'Customers transfer and attach a photo of the transfer to the order.'],
      ['whatsapp', 'WhatsApp confirmation', 'Send a link so the customer confirms or cancels, and cut down on fake orders.'],
      ['phone2', 'Run it from your phone', 'Manage products and orders from anywhere.'],
      ['refresh', 'Linked to Bexa POS', 'Online orders reach the cashier in your shop and stock is deducted.']
    ],
    faq: [
      ['Do I need technical experience?', 'No. The designs are ready, and the Nexa team helps you with the first setup steps.'],
      ['Is there a free trial?', 'Yes: 10 days and 10 orders with every feature.'],
      ['How do my customers pay?', 'Cash on delivery, payment in the shop, or InstaPay and mobile wallet transfers with a photo of the transfer.'],
      ['Can I use my own domain?', 'Yes. You can ask to connect your own domain, and our team helps you set it up.']
    ]
  },
  {
    slug: 'gold-jewelry-shop-system-egypt', ar: 'goldexa', product: 'goldexa', keyword: 'Gold & jewelry shop system', sub: 'Gold, jewelry and silver shops',
    title: 'Gold & Jewelry Shop Software in Egypt | Goldexa',
    description: 'Arabic software for gold, jewelry and silver shops in Egypt: sales, exchange and old-gold purchase in one invoice, gram price per karat, barcode stock, supplier accounts in grams and cash. Free 7-day trial.',
    h1: 'Gold and jewelry shop system<br><em>Accounts in grams and in pounds.</em>',
    lead: 'Goldexa is made in Egypt by Nexa Solutions for gold, jewelry and silver shops. It calculates by weight, karat and workmanship, and shows the profit left after you buy back the grams you sold. The interface is Arabic and it runs on Windows.',
    features: [
      ['store', 'Sale and exchange in one invoice', 'New pieces, old gold from the customer, and the difference to pay or refund.'],
      ['chart', 'Gram price per karat', 'Enter one karat and the rest are calculated, with separate selling and buying prices.'],
      ['target', 'Real profit', 'Workmanship profit and gold price difference are shown separately, with the net after replacement.'],
      ['tag', 'Barcode for every piece', 'Gross and net weight, karat, stones, workmanship and cost, with small jewelry labels.'],
      ['users', 'Supplier accounts', 'Metal in grams and workmanship in cash, settled with scrap, bullion or money.'],
      ['wifioff', 'Sales work offline', 'Data stays on your computer. Internet is needed to start the trial and once every 30 days for the licence.']
    ],
    faq: [
      ['Which karats does it support?', 'Gold 24, 23.5, 22, 21, 18, 14, 12 and 9, and silver 999, 925, 900, 800 and 600. You show only the ones you sell.'],
      ['Does it deduct the weight of stones?', 'Yes. Metal is priced on the net weight, and stones have their own price and cost.'],
      ['Can it run on several computers?', 'Not yet. The current version runs on one Windows 10 or 11 computer, with a separate account for each employee.'],
      ['Can I try it before buying?', 'Yes. Download the full version and try it for 7 days, then continue with the same data after activation.']
    ]
  }
];
