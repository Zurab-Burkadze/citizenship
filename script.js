const players = [
    { id: 0, cash: 3000, position: 0, colorClass: 'p1-token', eliminated: false, laps: 0, finished: false },
    { id: 1, cash: 3000, position: 0, colorClass: 'p2-token', eliminated: false, laps: 0, finished: false },
    { id: 2, cash: 3000, position: 0, colorClass: 'p3-token', eliminated: false, laps: 0, finished: false }
];

let activePlayerIndex = 0;
const totalTiles = 32;

// 100 კითხვისგან შემდგარი სუპერ-ბაზა
const masterQuizQuestions = [
    // === 🟢 მარტივი კითხვები (1-30) ===
    { q: "რა ჰქვია კომპანიის მიერ პროდუქტის გაყიდვით მიღებულ მთლიან ფულს, ხარჯების გამოკლებამდე?", options: ["მოგება", "შემოსავალი (Revenue)", "ინვესტიცია"], correct: 1, reward: 1000, penalty: 1500, level: "მარტივი" },
    { q: "ბაზარზე პროდუქტის ფასის კლებასთან ერთად, მომხმარებლის მხრიდან მასზე...", options: ["მოთხოვნა იზრდება", "მოთხოვნა მცირდება", "მოთხოვნა არ იცვლება"], correct: 0, reward: 1000, penalty: 1500, level: "მარტივი" },
    { q: "რა არის ბიუჯეტი?", options: ["გეგმა, რომელიც ასახავს მომავალ შემოსავლებსა და ხარჯებს", "კომპანიის თანამშრომელთა სია", "საგადასახადო ჯარიმა"], correct: 0, reward: 1000, penalty: 1500, level: "მარტივი" },
    { q: "რას ნიშნავს პროდუქტის 'რეკლამირება'?", options: ["პროდუქტის დამალვას კონკურენტებისგან", "მომხმარებლების ინფორმირებას და ყურადღების მიქცევას პროდუქტზე", "პროდუქტის თვითღირებულების გაზრდას"], correct: 1, reward: 1000, penalty: 1500, level: "მარტივი" },
    { q: "რა არის მთავარი განსხვავება 'ბოსსა' და 'ლიდერს' შორის?", options: ["ბოსი მხოლოდ ბრძანებებს გასცემს, ლიდერი კი გუნდს მოტივაციას აძლევს და ერთად მუშაობს", "ბოსი უფრო მეტ ხელფასს იღებს", "არანაირი სხვაობა არ არის"], correct: 0, reward: 1000, penalty: 1500, level: "მარტივი" },
    { q: "რა არის ბიზნესში 'ზარალი'?", options: ["როდესაც ხარჯები აჭარბებს მიღებულ შემოსავალს", "ახალი ოფისის ყიდვა", "კონკურენტის ბაზრიდან გასვლა"], correct: 0, reward: 1000, penalty: 1500, level: "მარტივი" },
    { q: "ვინ არის 'მეწარმე'?", options: ["ადამიანი, რომელიც რისკავს, იწყებს და მართავს საკუთარ ბიზნესს", "სახელმწიფო აუდიტორი", "ბანკის კონსულტანტი"], correct: 0, reward: 1000, penalty: 1500, level: "მარტივი" },
    { q: "რას ნიშნავს, როდესაც პროდუქტზე არის 'დეფიციტი'?", options: ["პროდუქტი იმაზე მეტია, ვიდრე ხალხს სჭირდება", "მოთხოვნა დიდია, მაგრამ პროდუქტის რაოდენობა ბაზარზე არასაკმარისია", "პროდუქტი ძალიან გაიაფდა"], correct: 1, reward: 1000, penalty: 1500, level: "მარტივი" },
    { q: "რა არის ონლაინ შოპინგი?", options: ["პროდუქციის მხოლოდ საბითუმო საწყობიდან ყიდვა", "ინტერნეტის საშუალებით ნივთების ან სერვისების დისტანციურად შეძენა", "სავაჭრო მოლში სიარული"], correct: 1, reward: 1000, penalty: 1500, level: "მარტივი" },
    { q: "რა არის პროდუქტის 'თვითღირებულება'?", options: ["ფასი, რომლითაც პროდუქტი მაღაზიაში იყიდება", "ყველა ის ხარჯი, რაც საჭირო გახდა ამ პროდუქტის დასამზადებლად", "კომპანიის სუფთა მოგება"], correct: 1, reward: 1000, penalty: 1500, level: "მარტივი" },
    { q: "რა მიზანი აქვს ფასდაკლების (აქციის) გამოცხადებას?", options: ["პროდუქტის სამუდამოდ გაუფასურება", "მოკლე დროში გაყიდვების მოცულობისა და კლიენტების ნაკადის გაზრდა", "კომპანიის დახურვა"], correct: 1, reward: 1000, penalty: 1500, level: "მარტივი" },
    { q: "რა არის ნაღდი ფული (Cash)?", options: ["ყველაზე ლიკვიდური აქტივი, რომელიც დაუყოვნებლივ გამოსაყენებელია", "მხოლოდ ბანკის გრძელვადიანი სესხი", "სარეკლამო ბანერი"], correct: 0, reward: 1000, penalty: 1500, level: "მარტივი" },
    { q: "ვინ არის ბიზნესში 'კლიენტი' (Client)?", options: ["პირი ან ორგანიზაცია, რომელიც ყიდულობს საქონელს ან მომსახურებას", "საგადასახადო ინსპექტორი", "კონკურენტი ფირმის მფლობელი"], correct: 0, reward: 1000, penalty: 1500, level: "მარტივი" },
    { q: "რას ნიშნავს ტერმინი 'მიწოდება' (Supply) ეკონომიკაში?", options: ["მომხმარებლის სურვილს იყიდოს ნივთი", "ბაზარზე გასაყიდად გამოტანილი პროდუქციის ან მომსახურების რაოდენობას", "პროდუქტის ტრანსპორტირებას საზღვარგარეთ"], correct: 1, reward: 1000, penalty: 1500, level: "მარტივი" },
    { q: "რა არის 'კონკურენცია' თავისუფალ ბაზარზე?", options: ["ბიზნესების შეთანხმება ფასებზე", "ბრძოლა კომპანიებს შორის ერთი და იმავე მომხმარებლის მოსაზიდად", "სახელმწიფო კონტროლის ფორმა"], correct: 1, reward: 1000, penalty: 1500, level: "მარტივი" },
    { q: "ვინ არის ბიზნესის 'პარტნიორი'?", options: ["პირი, ვისთან ერთადაც აარსებ და მართავ ბიზნესს და ინაწილებ რისკებს", "ნებისმიერი შემთხვევითი მყიდველი", "მხოლოდ ბანკის თანამშრომელი"], correct: 0, reward: 1000, penalty: 1500, level: "მარტივი" },
    { q: "რა არის პროდუქტის 'ფასი'?", options: ["პროდუქტის დამზადების დრო", "პროდუქტის ღირებულების ფულადი გამოხატულება ბაზარზე", "კომპანიის სარეკლამო ბიუჯეტი"], correct: 1, reward: 1000, penalty: 1500, level: "მარტივი" },
    { q: "რა არის 'ხელფასი'?", options: ["ინვესტორის მიერ გაღებული კაპიტალი", "დასაქმებულის მიერ შესრულებული სამუშაოსთვის მიღებული ფულადი ანაზღაურება", "სახელმწიფო ბაჟი"], correct: 1, reward: 1000, penalty: 1500, level: "მარტივი" },
    { q: "რას ნიშნავს ტერმინი 'იმპორტი'?", options: ["საკუთარი საქონლის გატანას უცხოეთში", "უცხო ქვეყნიდან საქონლის ან მომსახურების შემოტანას ადგილობრივ ბაზარზე", "პროდუქტის გადამუშავებას საწყობში"], correct: 1, reward: 1000, penalty: 1500, level: "მარტივი" },
    { q: "რას ნიშნავს ტერმინი 'ექსპორტი'?", options: ["საკუთარ ქვეყანაში წარმოებული საქონლის გატანას უცხოურ ბაზარზე გასაყიდად", "პროდუქციის ონლაინ შეკვეთას", "საგადასახადო შეღავათს"], correct: 0, reward: 1000, penalty: 1500, level: "მარტივი" },
    { q: "რა არის 'ბრენდი'?", options: ["კომპანიის იურიდიული მისამართი", "უნიკალური სახელი, ლოგო ან იმიჯი, რომელიც განასხვავებს პროდუქტს სხვებისგან", "საქონლის ფიზიკური წონა"], correct: 1, reward: 1000, penalty: 1500, level: "მარტივი" },
    { q: "რა არის 'ინფლაცია'?", options: ["ქვეყანაში ფულის მსყიდველობითი უნარის კლება და ფასების საერთო ზრდა", "პროდუქციის მასობრივი წარმოება", "ახალი სამუშაო ადგილების შექმნა"], correct: 0, reward: 1000, penalty: 1500, level: "მარტივი" },
    { q: "რა არის კომერციული ბანკის ძირითადი ფუნქცია?", options: ["მხოლოდ ვალუტის კურსის დადგენა", "ფულადი ანაბრების მიღება, შენახვა და სესხების გაცემა პროცენტით", "ქარხნების მართვა"], correct: 1, reward: 1000, penalty: 1500, level: "მარტივი" },
    { q: "რა არის 'დეპოზიტი' (ანაბარი) ბანკში?", options: ["ბანკიდან გამოტანილი ვალი", "ბანკში პროცენტის ან უსაფრთხოების მიზნით შეტანილი ფულადი თანხა", "საკრედიტო ბარათის ჯარიმა"], correct: 1, reward: 1000, penalty: 1500, level: "მარტივი" },
    { q: "რა არის 'სესხი' (Loan)?", options: ["კომპანიის მიერ სახელმწიფოსთვის ნაჩუქარი თანხა", "დროებით სარგებლობაში აღებული ფული, რომელიც განსაზღვრულ ვადებში პროცენტით უნდა დაბრუნდეს", "კომპანიის წმინდა მოგება"], correct: 1, reward: 1000, penalty: 1500, level: "მარტივი" },
    { q: "რა არის 'ინვესტიცია'?", options: ["მატერიალური ზარალის დათვლა", "კაპიტალის ან ფულის დაბანდება ბიზნესში მომავალში მოგების მიღების მიზნით", "პროდუქციის უტილიზაცია"], correct: 1, reward: 1000, penalty: 1500, level: "მარტივი" },
    { q: "რას აკეთებს კომპანიის 'მენეჯერი'?", options: ["მხოლოდ ფიზიკურ პროდუქტს ამზადებს", "გეგმავს, ორგანიზებას უწევს, მართავს და აკონტროლებს ბიზნეს პროცესებს", "ყიდულობს აქციებს ბირჟაზე"], correct: 1, reward: 1000, penalty: 1500, level: "მარტივი" },
    { q: "ვინ არის 'მომწოდებელი' (Supplier)?", options: ["კომპანია ან პირი, რომელიც ბიზნესს საჭირო ნედლეულით, მასალებით ან საქონლით ამარაგებს", "საბოლოო მყიდველი", "რეკლამის შემქმნელი"], correct: 0, reward: 1000, penalty: 1500, level: "მარტივი" },
    { q: "რა არის 'საქონელი' (Goods) ვაჭრობაში?", options: ["ნებისმიერი ფიზიკური პროდუქტი, რომელიც იწარმოება ან გამოიყენება გასაყიდად", "მხოლოდ გაწეული კონსულტაცია", "კომპანიის შიდა წესდება"], correct: 0, reward: 1000, penalty: 1500, level: "მარტივი" },
    { q: "რა არის 'მომსახურება' (Service)?", options: ["მატერიალური ნივთი, რომელიც საწყობში დევს", "არამატერიალური სასარგებლო საქმიანობა, რომელიც სრულდება კლიენტის მოთხოვნით", "საგადასახადო დეკლარაცია"], correct: 1, reward: 1000, penalty: 1500, level: "მარტივი" },

    // === 🟡 საშუალო კითხვები (31-65) ===
    { q: "რა არის კომპანიის 'სამიზნე აუდიტორია'?", options: ["კომპანიის აქციონერები", "ხალხის კონკრეტული ჯგუფი, ვისთვისაც ეს პროდუქტი იქმნება", "კონკურენტი ფირმები"], correct: 1, reward: 1500, penalty: 1000, level: "საშუალო" },
    { q: "თუ ბიზნესს სურს თავისი ლოგო და ბრენდის სახელი დაცული იყოს, მან უნდა დაარეგისტრიროს:", options: ["სასაქონლო ნიშანი (Trademark)", "შემოსავლების სამსახურის ანგარიში", "სესხის ხელშეკრულება"], correct: 0, reward: 1500, penalty: 1000, level: "საშუალო" },
    { q: "რა არის სტარტაპი?", options: ["ნებისმიერი ახალი პატარა სასურსათო მაღაზია", "ახლად შექმნილი, ინოვაციური ბიზნესი, რომელსაც აქვს სწრაფი ზრდის პოტენციალი", "სახელმწიფო საწარმო"], correct: 1, reward: 1500, penalty: 1000, level: "საშუალო" },
    { q: "რომელია ყველაზე პოპულარული გზა თანამედროვე ბიზნესის ციფრული მარკეტინგისთვის?", options: ["სოციალური მედიის (Facebook, Instagram, TikTok) ეფექტური მართვა", "სატელევიზიო რეკლამა", "ქუჩაში ფლაერების დარიგება"], correct: 0, reward: 1500, penalty: 1000, level: "საშუალო" },
    { q: "რა იგულისხმება მარკეტინგულ '4P' მოდელში?", options: ["Product, Price, Place, Promotion", "Plan, Profit, Peer, Policy", "Process, Packaging, People, Power"], correct: 0, reward: 1500, penalty: 1000, level: "საშუალო" },
    { q: "რა არის კომპანიის აქტივი (Asset)?", options: ["ყველაფერი, რაც კომპანიის მფლობელობაშია და აქვს ეკონომიკური ღირებულება", "კომპანიის მიერ გადასახდელი ვალები", "სარეკლამო სააგენტოს მომსახურება"], correct: 0, reward: 1500, penalty: 1000, level: "საშუალო" },
    { q: "რა არის ვალდებულება (Liability) ბალანსში?", options: ["წლის წმინდა მოგება", "ფინანსური ვალი ან ვალდებულება სხვა მხარის მიმართ", "პროდუქტის ხარისხის გარანტია"], correct: 1, reward: 1500, penalty: 1000, level: "საშუალო" },
    { q: "რას ნიშნავს B2B მოდელი?", options: ["Business to Business (ბიზნესი ბიზნესისთვის)", "Business to Consumer", "Bank to Business"], correct: 0, reward: 1500, penalty: 1000, level: "საშუალო" },
    { q: "რა არის ფიქსირებული ხარჯის მაგალითი?", options: ["წარმოებული პროდუქციის ნედლეული", "ოფისის ყოველთვიური ქირა", "გაყიდვების მიხედვით გადახდილი ბონუსები"], correct: 1, reward: 1500, penalty: 1000, level: "საშუალო" },
    { q: "რა არის ცვლადი ხარჯის მაგალითი?", options: ["ადმინისტრაციის ფიქსირებული ხელფასები", "პროდუქტის შესაფუთი მასალების ხარჯი", "შენობის დაზღვევის გადასახადი"], correct: 1, reward: 1500, penalty: 1000, level: "საშუალო" },
    { q: "რას ნიშნავს შემოკლება 'შპს'?", options: ["შეზღუდული პასუხისმგებლობის საზოგადოება", "სახელმწიფო პარტნიორული სექტორი", "შიდა საწარმოო სტრატეგია"], correct: 0, reward: 1500, penalty: 1000, level: "საშუალო" },
    { q: "რა არის ბაზრის სეგმენტაცია?", options: ["მომხმარებელთა დაყოფა ჯგუფებად საერთო მახასიათებლების მიხედვით", "კონკურენტების იურიდიული დევნა", "პროდუქციის ფასების ხელოვნური გაორმაგება"], correct: 0, reward: 1500, penalty: 1000, level: "საშუალო" },
    { q: "რას ნიშნავს 'მარჟა' ფასწარმოქმნაში?", options: ["თვითღირებულებასა და გასაყიდ ფასს შორის სხვაობას", "საბითუმო შესყიდვის ფასს", "სარეკლამო ბიუჯეტის ჯამს"], correct: 0, reward: 1500, penalty: 1000, level: "საშუალო" },
    { q: "რა განსხვავებაა შემოსავალსა და მოგებას შორის?", options: ["შემოსავალი არის სრული მიღებული თანხა, მოგება კი — ხარჯების გამოკლების შემდეგ დარჩენილი", "არანაირი სხვაობა არ არის", "მოგება ყოველთვის მეტია შემოსავალზე"], correct: 0, reward: 1500, penalty: 1000, level: "საშუალო" },
    { q: "რა არის 'ლოგისტიკა' (Logistics)?", options: ["პროდუქციის წარმოების ხარისხის კონტროლი", "საქონლის ტრანსპორტირების, საწყობში შენახვისა და მიწოდების მართვის პროცესი", "კომპანიის იურიდიული დაცვა"], correct: 1, reward: 1500, penalty: 1000, level: "საშუალო" },
    { q: "რას ნიშნავს 'დივერსიფიკაცია' (Diversification) ბიზნესში?", options: ["მხოლოდ ერთი პროდუქტის ხარისხის გაუმჯობესებას", "ინვესტიციების ან პროდუქტების გადანაწილებას სხვადასხვა სფეროში რისკების შესამცირებლად", "კომპანიის თანამშრომლების შემცირებას"], correct: 1, reward: 1500, penalty: 1000, level: "საშუალო" },
    { q: "რა არის აქტივის 'ლიკვიდურობა' (Liquidity)?", options: ["აქტივის ფიზიკური მდგომარეობა საწყობში", "აქტივის უნარი, სწრაფად გადაიზარდოს ნაღდ ფულად ფასის დაუკარგავად", "კომპანიის წლიური დავალიანება"], correct: 1, reward: 1500, penalty: 1000, level: "საშუალო" },
    { q: "რა არის 'საცალო ვაჭრობა' (Retail)?", options: ["პროდუქციის დიდი პარტიებით მიყიდვა ქარხნებისთვის", "პროდუქციის მცირე რაოდენობით გაყიდვა პირდაპირ საბოლოო მომხმარებელზე", "სახელმწიფო შესყიდვების ტენდერი"], correct: 1, reward: 1500, penalty: 1000, level: "საშუალო" },
    { q: "რა არის 'საბითუმო ვაჭრობა' (Wholesale)?", options: ["საქონლის დიდ პარტიებად გაყიდვა სხვა ბიზნესების ან გადამყიდველებისთვის", "ქუჩაში პროდუქციის საცდელი დარიგება", "ინტერნეტ-აუქციონი"], correct: 0, reward: 1500, penalty: 1000, level: "საშუალო" },
    { q: "რას ნიშნავს 'აუთსორსინგი' (Outsourcing)?", options: ["ახალი თანამშრომლების ოფისში აყვანას", "გარკვეული ბიზნეს პროცესების ან დავალებების გადაცემას გარე სპეციალიზებული კომპანიისთვის", "კომპანიის ფილიალების დახურვას"], correct: 1, reward: 1500, penalty: 1000, level: "საშუალო" },
    { q: "რას ნიშნავს მარკეტინგული შემოკლება B2C?", options: ["Business to Consumer (ბიზნესი პირდაპირ საბოლოო მომხმარებლისთვის)", "Bank to Corporation", "Business to Business"], correct: 0, reward: 1500, penalty: 1000, level: "საშუალო" },
    { q: "რა არის ბიზნესის 'მისია' (Mission Statement)?", options: ["კომპანიის ფინანსური დანაკარგების ანგარიში", "კომპანიის არსებობის მთავარი მიზნის, ფასეულობებისა და ფილოსოფიის მოკლე აღწერა", "ახალი ოფისის გეგმა"], correct: 1, reward: 1500, penalty: 1000, level: "საშუალო" },
    { q: "რა არის 'ფინანსური აუდიტი'?", options: ["კომპანიის სარეკლამო კამპანიის ტესტირება", "კომპანიის ფინანსური და ბუღალტრული ანგარიშგების დამოუკიდებელი, ოფიციალური შემოწმება", "კონკურენტების ფასების შესწავლა"], correct: 1, reward: 1500, penalty: 1000, level: "საშუალო" },
    { q: "ვინ არის 'აქციონერი' (Shareholder)?", options: ["კომპანიის დაქირავებული მთავარი მენეჯერი", "პირი ან ორგანიზაცია, რომელიც ფლობს კომპანიის მინიმუმ ერთ აქციას (წილს)", "ბანკის წარმომადგენელი კრებაზე"], correct: 1, reward: 1500, penalty: 1000, level: "საშუალო" },
    { q: "რა არის 'დივიდენდი' (Dividend)?", options: ["საგადასახადო ჯარიმის სახეობა", "კომპანიის წმინდა მოგების ნაწილი, რომელიც ნაწილდება აქციონერებზე მათი წილის პროპორციულად", "ბანკის ყოველთვიური მომსახურების საკომისიო"], correct: 1, reward: 1500, penalty: 1000, level: "საშუალო" },
    { q: "რა არის 'სტარტაპ ინკუბატორი'?", options: ["ახალი პროდუქტების შესაფუთი ქარხანა", "ორგანიზაცია, რომელიც ახალბედა სტარტაპებს საწყის ეტაპზე სამუშაო სივრცით, მენტორობითა და რესურსებით ეხმარება", "საფონდო ბირჟის განყოფილება"], correct: 1, reward: 1500, penalty: 1000, level: "საშუალო" },
    { q: "რა არის 'ობლიგაცია' (Bond)?", options: ["უვადო აქცია ფირმაში", "სავალო ფასიანი ქაღალდი, რომლითაც კომპანია ან სახელმწიფო ინვესტორისგან სესხულობს ფულს გარკვეული პროცენტით", "სარეკლამო ხელშეკრულება"], correct: 1, reward: 1500, penalty: 1000, level: "საშუალო" },
    { q: "რა არის ბაზრის 'ნიშა' (Niche Market)?", options: ["ბაზრის უდიდესი და ყველაზე კონკურენტული ნაწილი", "ბაზრის სპეციფიკური, ვიწრო სეგმენტი, რომელიც ორიენტირებულია კონკრეტული ტიპის მომხმარებელზე", "საქონლის ფასდაკლების პერიოდი"], correct: 1, reward: 1500, penalty: 1000, level: "საშუალო" },
    { q: "რას ნიშნავს 'ბრენდის ლოიალურობა' (Brand Loyalty)?", options: ["პროდუქტის დაბალ ფასს მაღაზიაში", "მომხმარებლის ერთგულებასა და მიჯაჭვულობას ერთი კონკრეტული ბრენდის მიმართ", "კონკურენტების მიერ ლოგოს კოპირებას"], correct: 1, reward: 1500, penalty: 1000, level: "საშუალო" },
    { q: "რა არის 'CRM' სისტემის მთავარი დანიშნულება ბიზნესში?", options: ["ბუღალტრული ბალანსის ავტომატური შედგენა", "მომხმარებლებთან ურთიერთობის ეფექტური მართვა, მონაცემების შენახვა და გაყიდვების ანალიზი", "საწყობში ნივთების დათვლა"], correct: 1, reward: 1500, penalty: 1000, level: "საშუალო" },
    { q: "რას ნიშნავს კორპორაციული სოციალური პასუხისმგებლობა (CSR)?", options: ["მხოლოდ გადასახადების დროულად გადახდას", "ბიზნესის ნებაყოფლობით წვლილს საზოგადოების, ეკოლოგიისა და ეკონომიკური გარემოს გაუმჯობესებაში", "კომპანიის დირექტორის სამუშაო განრიგს"], correct: 1, reward: 1500, penalty: 1000, level: "საშუალო" },
    { q: "რა არის 'ქრაუდფანდინგი' (Crowdfunding)?", options: ["ბანკიდან დიდი იპოთეკური სესხის აღება", "პროექტის ან ბიზნესის დაფინანსება ინტერნეტით, ბევრი ადამიანის მიერ გაღებული მცირე თანხებით", "აქციების გაყიდვა შავ ბაზარზე"], correct: 1, reward: 1500, penalty: 1000, level: "საშუალო" },
    { q: "რას ნიშნავს ტერმინი 'ინვენტარი' (Inventory) ბიზნესში?", options: ["ოფისის ავეჯის დიზაინს", "კომპანიის მფლობელობაში არსებულ მზა პროდუქციას, საქონელს ან ნედლეულს საწყობში", "თანამშრომელთა იურიდიულ სიას"], correct: 1, reward: 1500, penalty: 1000, level: "საშუალო" },
    { q: "რა არის 'ფასწარმოქმნის სტრატეგია' (Pricing Strategy)?", options: ["პროდუქტის ხარისხის შეფასება", "მეთოდოლოგია, რომლითაც კომპანია ადგენს ოპტიმალურ გასაყიდ ფასს მოთხოვნისა და ხარჯების გათვალისწინებით", "კონკურენტის გაკოტრების გეგმა"], correct: 1, reward: 1500, penalty: 1000, level: "საშუალო" },
    { q: "ვინ არის ბიზნესში 'დისტრიბუტორი'?", options: ["საბოლოო რიგითი მყიდველი", "შუამავალი კომპანია, რომელიც მწარმოებლისგან მასობრივად ყიდულობს საქონელს და საცალო მაღაზიებს აწვდის", "კომპანიის მთავარი დიზაინერი"], correct: 1, reward: 1500, penalty: 1000, level: "საშუალო" },

    // === 🔴 რთული კითხვები (66-100) ===
    { q: "რა არის SWOT ანალიზის უპირატესი დანიშნულება?", options: ["შიდა და გარე ფაქტორების სტრატეგიული შეფასება", "ყოველთვიური გაყიდვების დათვლა", "ახალი თანამშრომლების შეფასება"], correct: 0, reward: 2500, penalty: 500, level: "რთული" },
    { q: "რას ასახავს ROI მარკეტინგულ კამპანიაში?", options: ["ბრენდის პოპულარობის ინდექსს", "ინვესტირებული თანხის ფინანსურ უკუგებას", "ვებ-გვერდზე შემოსული ხალხის რაოდენობას"], correct: 1, reward: 2500, penalty: 500, level: "რთული" },
    { q: "რა არის MVP სტარტაპის საწყის ეტაპზე?", options: ["ყველაზე ძვირადღირებული პროდუქტი", "მინიმალური სიცოცხლისუნარიანი პროდუქტი ტესტირებისთვის", "კომპანიის საუკეთესო თანამშრომელი"], correct: 1, reward: 2500, penalty: 500, level: "რთული" },
    { q: "რას ნიშნავს ტერმინი 'Break-even Point' (უზარალობის წერტილი)?", options: ["მთლიანი კაპიტალის დაკარგვას", "მომენტს, როცა შემოსავალი ფარავს ხარჯებს, მაგრამ მოგება 0-ია", "აქციების ფასის მკვეთრ ვარდნას"], correct: 1, reward: 2500, penalty: 500, level: "რთული" },
    { q: "როგორ მოქმედებს დეფლაცია ეკონომიკაზე?", options: ["ზრდის პროდუქტებზე ფასებს", "იწვევს ფასების საერთო ვარდნას და ზრდის ფულის მსყიდველობით უნარს", "არ ახდენს გავლენას ბაზარზე"], correct: 1, reward: 2500, penalty: 500, level: "რთული" },
    { q: "რა არის მონოპოლიის მთავარი ნიშანი?", options: ["ბაზარზე ასობით მცირე კონკურენტის არსებობა", "მხოლოდ ერთი მიმწოდებლის მიერ მთელი ბაზრის კონტროლი", "სახელმწიფო სუბსიდიების სიმრავლე"], correct: 1, reward: 2500, penalty: 500, level: "რთული" },
    { q: "ვინ არის 'ანგელოზი ინვესტორი'?", options: ["სახელმწიფო აუდიტორი", "კერძო პირი, რომელიც ადრეულ სტარტაპებში რისკიან კაპიტალს დებს", "ბანკის ლიკვიდატორი"], correct: 1, reward: 2500, penalty: 500, level: "რთული" },
    { q: "რას ნიშნავს ტერმინი 'Bootstrapping'?", options: ["ბიზნესის დაწყება გარე ინვესტიციების გარეშე, პირადი დანაზოგებით", "ვენჩურული ფონდებიდან დიდი ფულის მოზიდვას", "კომპანიის აქციების ბირჟაზე გატანას"], correct: 0, reward: 2500, penalty: 500, level: "რთული" },
    { q: "რა არის ფრენჩაიზი (Franchise)?", options: ["უფლება, მართო ბიზნესი ცნობილი ბრენდის სახელითა და მოდელით", "ახალი სასაქონლო ნიშნის უფასო რეგისტრაცია", "პროდუქტის ექსპორტზე გატანის ნებართვა"], correct: 0, reward: 2500, penalty: 500, level: "რთული" },
    { q: "რას ასახავს ფულადი ნაკადების უწყისი (Cash Flow)?", options: ["კომპანიის საბაზრო იმიჯს", "რეალურად შემოსული და გასული ნაღდი ფულის მოძრაობას", "თანამშრომლების კვალიფიკაციას"], correct: 1, reward: 2500, penalty: 500, level: "რთული" },
    { q: "რა არის ვენჩურული კაპიტალი?", options: ["დაბალრისკიანი სახელმწიფო ობლიგაციები", "ინვესტიციები მაღალი ზრდის პოტენციალის მქონე, რისკიან სტარტაპებში", "სტანდარტული იპოთეკური სესხი"], correct: 1, reward: 2500, penalty: 500, level: "რთული" },
    { q: "რას ნიშნავს ტერმინი 'Churn Rate'?", options: ["კომპანიის ყოველდღიურ მოგებას", "მომხმარებლების გადინების (დაკარგვის) მაჩვენებელს დროის მონაკვეთში", "ახალი აქციონერების რაოდენობას"], correct: 1, reward: 2500, penalty: 500, level: "რთული" },
    { q: "რა არის ბიზნეს აქსელერატორი?", options: ["ინტენსიური პროგრამა, რომელიც სტარტაპს სწრაფ ზრდასა და დაფინანსებაში ეხმარება", "ინფლაციის გამომწვევი ეკონომიკური მექანიზმი", "ქარხნული კონვეიერის ნაწილი"], correct: 0, reward: 2500, penalty: 500, level: "რთული" },
    { q: "რა არის 'Lean Startup' მეთოდოლოგია?", options: ["დიდი სესხებით მუშაობის პრინციპი", "ბიზნესის განვითარება მცირე რესურსებით, სწრაფი ტესტირებებითა და ვალიდაციით", "მხოლოდ ძვირადღირებული მედიარეკლამა"], correct: 1, reward: 2500, penalty: 500, level: "რთული" },
    { q: "რა არის ფასის ელასტიურობა მოთხოვნის მიმართ?", options: ["პროდუქტის შენახვის პირობები", "მაჩვენებელი იმისა, თუ რამდენად იცვლება მოთხოვნა ფასის ცვლილებისას", "ვალუტის გაცვლითი კურსი"], correct: 1, reward: 2500, penalty: 500, level: "რთული" },
    { q: "რას ნიშნავს ტერმინი 'LTV' (Lifetime Value) მარკეტინგში?", options: ["კომპანიის არსებობის ხანგრძლივობას", "მთლიან შემოსავალს, რომელიც ერთ კლიენტს მოაქვს კომპანიასთან ურთიერთობის განმავლობაში", "ლოგოს შექმნის ღირებულებას"], correct: 1, reward: 2500, penalty: 500, level: "რთული" },
    { q: "რა არის 'CAC' (Customer Acquisition Cost)?", options: ["ერთი ახალი კლიენტის მოსაზიდად დახარჯული საშუალო თანხა", "კომპანიის ყოველწლიური საწარმოო გადასახადი", "აქციების ნომინალური ფასი"], correct: 0, reward: 2500, penalty: 500, level: "რთული" },
    { q: "რა არის 'Blue Ocean Strategy'?", options: ["სასტიკი საფასო ომი არსებულ კონკურენტებთან", "ახალი, უკონკურენტო ბაზრის შექმნა და ათვისება", "საზღვაო გადაზიდვების მონოპოლიზაცია"], correct: 1, reward: 2500, penalty: 500, level: "რთული" },
    { q: "რა არის ფირმის 'გუდვილი' (Goodwill)?", options: ["კომპანიის მატერიალური ტექნიკა", "არამატერიალური აქტივი — რეპუტაცია, კლიენტების ბაზა და ბრენდის სიძლიერე", "უფასო საქველმოქმედო ფონდი"], correct: 1, reward: 2500, penalty: 500, level: "რთული" },
    { q: "რა არის 'Freemium' ბიზნეს მოდელი?", options: ["პროდუქტი სრულიად უფასოა სამუდამოდ", "პროდუქტის საბაზისო ვერსია უფასოა, დამატებითი (პრემიუმ) ფუნქციები კი — ფასიანი", "მხოლოდ ფიზიკურ მაღაზიებში ვაჭრობა"], correct: 1, reward: 2500, penalty: 500, level: "რთული" },
    { q: "რა არის ფინანსური ბერკეტი (Leverage)?", options: ["ნასესხები სახსრების გამოყენება ინვესტიციის პოტენციური უკუგების გასაზრდელად", "კომპანიის დირექტორის უფლებამოსილება", "საბანკო ანგარიშების დაბლოკვა"], correct: 0, reward: 2500, penalty: 500, level: "რთული" },
    { q: "რა არის 'Unicorn' (მარტორქა) სტარტაპი?", options: ["სტარტაპი, რომლის საბაზრო შეფასებამ 1 მილიარდ დოლარს გადააჭარბა", "კომპანია, რომელიც ცხოველთა დაცვაზე მუშაობს", "წამგებიანი სახელმწიფო საწარმო"], correct: 0, reward: 2500, penalty: 500, level: "რთული" },
    { q: "რა არის 'Pivot' (პივოტი) სტარტაპ მენეჯმენტში?", options: ["ბიზნესის სრული გაკოტრება", "კომპანიის სტრატეგიული მიმართულების ან ბიზნეს მოდელის შეცვლა ტესტირების საფუძველზე", "ინვესტორების საბჭოს დაშლა"], correct: 1, reward: 2500, penalty: 500, level: "რთული" },
    { q: "რა არის 'Opportunity Cost' (ალტერნატიული ხარჯი)?", options: ["ოფიციალური ფინანსური ჯარიმა", "სარგებელი, რომელსაც კარგავ კონკრეტული ალტერნატივის არჩევისას სხვა გზაზე უარის თქმით", "პროდუქტის რეკლამირების ფასი"], correct: 1, reward: 2500, penalty: 500, level: "რთული" },
    { q: "რას ნიშნავს ფინანსური ტერმინი 'IPO' (Initial Public Offering)?", options: ["კომპანიის მიერ ბანკის სესხის სრულად დაფარვას", "კომპანიის აქციების პირველად განთავსებას საფონდო ბირჟაზე ფართო საზოგადოებისთვის", "ბიზნესის დახურვას და ქონების გაყიდვას"], correct: 1, reward: 2500, penalty: 500, level: "რთული" },
    { q: "რას ნიშნავს 'ჰეჯირება' (Hedging) ფინანსურ მენეჯმენტში?", options: ["პროდუქციის ფასების ხელოვნურ გაზრდას მოგების მიზნით", "სპეციალური ფინანსური ინსტრუმენტების გამოყენებას ბაზარზე არსებული რისკების დასაზღვევად", "კომპანიის თანამშრომელთა დაზღვევას"], correct: 1, reward: 2500, penalty: 500, level: "რთული" },
    { q: "რას ნიშნავს ტერმინი 'ხარის ბაზარი' (Bull Market) საფონდო ბირჟაზე?", options: ["აქციებისა და ფასიანი ქაღალდების ფასების გრძელვადიან და მკაფიო ზრდის ტენდენციას", "ბაზრის სრულ კრახს და გაკოტრებებს", "სასოფლო-სამეურნეო პროდუქტების მონოპოლიას"], correct: 0, reward: 2500, penalty: 500, level: "რთული" },
    { q: "რას ნიშნავს ტერმინი 'დათვის ბაზარი' (Bear Market) საფონდო ბირჟაზე?", options: ["ბაზარზე ახალი მსხვილი ინვესტორების შემოსვლას", "ფასიანი ქაღალდების ფასების ხანგრძლივ და დაღმავალ ტენდენციას (კლებას)", "ვალუტის კურსის მკვეთრ სტაბილიზაციას"], correct: 1, reward: 2500, penalty: 500, level: "რთული" },
    { q: "რა არის 'კაპიტალის ნამატი' (Capital Gains)?", options: ["ინვესტორის მიერ ყოველთვიურად აღებული პროცენტი", "მოგება, რომელიც მიიღება აქტივის (მაგ. აქციის ან უძრავი ქონების) უფრო ძვირად გაყიდვით, ვიდრე შეძენილი იქნა", "კომპანიის ძირითადი საწესდებო კაპიტალი"], correct: 1, reward: 2500, penalty: 500, level: "რთული" },
    { q: "რას გულისხმობს მაკროეკონომიკური ტერმინი 'სტაგფლაცია' (Stagflation)?", options: ["ეკონომიკის სწრაფ ზრდას ინფლაციის გარეშე", "ეკონომიკურ სტაგნაციას (უძრაობას) მაღალ ინფლაციასა და უმუშევრობასთან ერთად", "ქვეყნის ოფიციალურ დეფოლტს"], correct: 1, reward: 2500, penalty: 500, level: "რთული" },
    { q: "რას ნიშნავს ბიზნეს ტერმინი 'M&A' (Mergers and Acquisitions)?", options: ["ახალი მარკეტინგული კამპანიის დაგეგმვას", "კომპანიების სტრატეგიული შერწყმისა და სხვა ბიზნესების შთანთქმის (ყიდვის) პროცესებს", "საერთაშორისო საზღვაო გადაზიდვების წესებს"], correct: 1, reward: 2500, penalty: 500, level: "რთული" },
    { q: "რა არის 'EBITDA' ფინანსურ ანალიზში?", options: ["კომპანიის სუფთა მოგება გადასახადების გადახდის შემდეგ", "საოპერაციო მოგება პროცენტების, გადასახადების, ცვეთისა და ამორტიზაციის გამოკლებამდე", "აქციონერთა საბჭოს წლიური ბიუჯეტი"], correct: 1, reward: 2500, penalty: 500, level: "რთული" },
    { q: "რას ნიშნავს ტერმინი 'ბენჩმარკინგი' (Benchmarking) მენეჯმენტში?", options: ["ახალი თანამშრომლებისთვის ტესტების მომზადებას", "საკუთარი ბიზნეს პროცესებისა და მაჩვენებლების შედარებას ინდუსტრიის საუკეთესო სტანდარტებთან ან კონკურენტებთან", "პროდუქტის თვითღირებულების ხელოვნურ შემცირებას"], correct: 1, reward: 2500, penalty: 500, level: "რთული" },
    { q: "რა არის 'ვენჩურული კაპიტალის ფონდი' (Venture Capital Fund)?", options: ["დაბალრისკიანი სახელმწიფო ობლიგაციების ფონდი", "საინვესტიციო ფონდი, რომელიც აფინანსებს მაღალი რისკისა და ექსპონენციალური ზრდის პოტენციალის მქონე სტარტაპებს წილის სანაცვლოდ", "საქველმოქმედო ორგანიზაცია"], correct: 1, reward: 2500, penalty: 500, level: "რთული" },
    { q: "რას ნიშნავს ტერმინი 'Scalability' (მასშტაბირებადობა) სტარტაპში?", options: ["ოფისის ფართობის ფიზიკურ გაზრდას", "ბიზნესის უნარს, მკვეთრად გაზარდოს შემოსავლები საოპერაციო ხარჯების პროპორციული ზრდის გარეშე", "პროდუქტის ვარგისიანობის ვადის გაგრძელებას"], correct: 1, reward: 2500, penalty: 500, level: "რთული" }
];

let currentGameQuestions = [];

const marketEvents = [
    { text: "📉 გლობალური ინფლაცია! ნედლეული საგრძნობლად გაძვირდა: -1500₾.", effect: -1500 },
    { text: "🚀 თქვენი სტარტაპის ინოვაციური მოდელი ტელევიზიით გააშუქეს! +1500₾.", effect: 1500 },
    { text: "⚙️ მოულოდნელი კიბერ-შეტევა სერვერებზე და უსაფრთხოების ხარჯი: -1200₾.", effect: -1200 },
    { text: "🤝 ინვესტორმა თქვენს პროექტში მცირე წილი იყიდა: +1500₾.", effect: 1500 }
];

// LocalStorage-ზე დაფუძნებული ფილტრაცია მუდმივი რანდომულობისთვის (არაგამეორებადობა თამაშებს შორის)
function prepareQuestionPool() {
    let history = JSON.parse(localStorage.getItem('global_asked_questions_history')) || [];
    
    currentGameQuestions = masterQuizQuestions.filter(q => !history.includes(q.q));
    
    if (currentGameQuestions.length === 0) {
        history = [];
        localStorage.setItem('global_asked_questions_history', JSON.stringify([]));
        currentGameQuestions = [...masterQuizQuestions];
    }
    
    // Fisher-Yates ალგორითმი
    for (let i = currentGameQuestions.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [currentGameQuestions[i], currentGameQuestions[j]] = [currentGameQuestions[j], currentGameQuestions[i]];
    }
}

function initGame() {
    prepareQuestionPool();
    updateTokensOnBoard();
    updateUI();
}

function logMessage(text) {
    const logs = document.getElementById('logs');
    logs.innerHTML += `<p class="log-entry">${text}</p>`;
    logs.scrollTop = logs.scrollHeight;
}

function playTurn() {
    document.getElementById('roll-btn').disabled = true;
    const player = players[activePlayerIndex];
    
    const diceView = document.getElementById('dice-view');
    let counter = 0;
    
    const interval = setInterval(() => {
        const tempDice = Math.floor(Math.random() * 6) + 1;
        diceView.textContent = getDiceIcon(tempDice);
        diceView.style.transform = `rotate(${counter * 45}deg)`;
        counter++;
        if (counter > 8) {
            clearInterval(interval);
            
            const diceValue = Math.floor(Math.random() * 6) + 1;
            diceView.textContent = getDiceIcon(diceValue);
            diceView.style.transform = "rotate(0deg)";
            
            const oldPosition = player.position;
            player.position = (player.position + diceValue) % totalTiles;
            
            logMessage(`🎲 მოთამაშე ${activePlayerIndex + 1}-მა გააგორა ${diceValue} და გადავიდა უჯრაზე #${player.position}.`);
            
            if (oldPosition + diceValue >= totalTiles) {
                player.laps++;
                logMessage(`🏁 მოთამაშე ${activePlayerIndex + 1}-მა დაასრულა მე-${player.laps} წრე!`);
                if (player.laps >= 3) {
                    player.finished = true;
                    document.getElementById(`p${activePlayerIndex}-card`).classList.add('finished');
                    logMessage(`🎉 მოთამაშე ${activePlayerIndex + 1}-მა წარმატებით დაასრულა 3 წრე!`);
                }
            }
            
            updateTokensOnBoard();
            handleTileAction(player);
        }
    }, 60);
}

function getDiceIcon(val) {
    const icons = ['⚀', '⚁', '⚂', '⚃', '⚄', '⚅'];
    return icons[val - 1];
}

function updateTokensOnBoard() {
    document.querySelectorAll('.tokens').forEach(t => t.innerHTML = '');
    players.forEach(p => {
        if (!p.eliminated && !p.finished) {
            const tileTokensContainer = document.querySelector(`#tile-${p.position} .tokens`);
            if (tileTokensContainer) {
                tileTokensContainer.innerHTML += `<span class="token ${p.colorClass}"></span>`;
            }
        }
    });
}

function handleTileAction(player) {
    if (player.finished) {
        endTurn();
        return;
    }

    const tile = document.getElementById(`tile-${player.position}`);
    
    if (tile.classList.contains('tile-quiz')) {
        openQuizModal(player);
    } 
    else if (tile.classList.contains('tile-event')) {
        openEventModal(player);
    } 
    else if (tile.classList.contains('tile-tax')) {
        player.cash -= 1200; 
        logMessage(`⚖️ საგადასახადო ვალდებულება: მოთამაშე ${activePlayerIndex + 1} -1200₾.`);
        updateUI();
        endTurn();
    } 
    else if (tile.classList.contains('tile-grant')) {
        player.cash += 1000; 
        logMessage(`💰 სახელმწიფო სუბსიდია: მოთამაშე ${activePlayerIndex + 1} +1000₾.`);
        updateUI();
        endTurn();
    } else {
        endTurn(); 
    }
}

function openQuizModal(player) {
    const modal = document.getElementById('game-modal');
    const title = document.getElementById('modal-title');
    const desc = document.getElementById('modal-description');
    const optionsCont = document.getElementById('modal-options');
    const closeBtn = document.getElementById('modal-close');
    
    closeBtn.style.display = "none";
    optionsCont.innerHTML = "";
    
    if (currentGameQuestions.length === 0) {
        prepareQuestionPool();
    }
    
    const currentQuiz = currentGameQuestions.shift();
    
    let history = JSON.parse(localStorage.getItem('global_asked_questions_history')) || [];
    history.push(currentQuiz.q);
    localStorage.setItem('global_asked_questions_history', JSON.stringify(history));
    
    title.textContent = `❓ ბიზნეს-ქვიზი [${currentQuiz.level}] (მოთამაშე ${activePlayerIndex + 1})`;
    desc.textContent = currentQuiz.q;
    
    currentQuiz.options.forEach((opt, idx) => {
        const btn = document.createElement('button');
        btn.className = 'opt-btn';
        btn.textContent = opt;
        btn.dataset.index = idx;
        
        btn.onclick = () => {
            document.querySelectorAll('.opt-btn').forEach(b => b.disabled = true);
            
            if (idx === currentQuiz.correct) {
                btn.style.background = "#2ecc71";
                btn.style.borderColor = "#2ecc71";
                player.cash += currentQuiz.reward;
                logMessage(`✅ სწორი პასუხი! მოთამაშე ${activePlayerIndex + 1} +${currentQuiz.reward}₾.`);
            } else {
                btn.style.background = "#e74c3c";
                btn.style.borderColor = "#e74c3c";
                
                const correctBtn = optionsCont.querySelector(`[data-index="${currentQuiz.correct}"]`);
                if (correctBtn) {
                    correctBtn.style.background = "#2ecc71";
                    correctBtn.style.borderColor = "#ffffff";
                    correctBtn.style.boxShadow = "0 0 10px #2ecc71";
                }
                
                player.cash -= currentQuiz.penalty;
                logMessage(`❌ არასწორი პასუხი [${currentQuiz.level} კითხვა]! მოთამაშე ${activePlayerIndex + 1} -${currentQuiz.penalty}₾.`);
            }
            updateUI();
            closeBtn.style.display = "block";
        };
        optionsCont.appendChild(btn);
    });
    
    modal.classList.add('open');
}

function openEventModal(player) {
    const modal = document.getElementById('game-modal');
    const title = document.getElementById('modal-title');
    const desc = document.getElementById('modal-description');
    const optionsCont = document.getElementById('modal-options');
    const closeBtn = document.getElementById('modal-close');
    
    optionsCont.innerHTML = "";
    closeBtn.style.display = "block";
    
    const event = marketEvents[Math.floor(Math.random() * marketEvents.length)];
    title.textContent = "📊 საბაზრო შემთხვევა!";
    desc.textContent = event.text;
    
    player.cash += event.effect;
    updateUI();
    
    modal.classList.add('open');
}

function closeModal() {
    document.getElementById('game-modal').classList.remove('open');
    endTurn();
}

function endTurn() {
    if (!players[activePlayerIndex].eliminated && players[activePlayerIndex].cash <= 0) {
        players[activePlayerIndex].eliminated = true;
        players[activePlayerIndex].cash = 0;
        document.getElementById(`p${activePlayerIndex}-card`).classList.add('eliminated');
        logMessage(`🚨 მოთამაშე ${activePlayerIndex + 1} გაკოტრდა და ვეღარ გააგრძელებს მარათონს!`);
        updateTokensOnBoard();
    }

    const runningPlayers = players.filter(p => !p.eliminated && !p.finished);
    
    if (runningPlayers.length === 0) {
        let winner = null;
        let maxCash = -1;
        
        players.forEach(p => {
            if (!p.eliminated && p.cash > maxCash) {
                maxCash = p.cash;
                winner = p;
            }
        });
        
        if (winner) {
            alert(`🏆 მარათონი დასრულდა! ყველაზე ეფექტურმა კაპიტალისტმა გაიმარჯვა! მოთამაშე #${winner.id + 1} - ბიუჯეტი: ${winner.cash}₾.`);
        } else {
            alert(`🚨 ბაზარმა ყველა მოთამაშე გაანადგურა! სამივე სტარტაპი გაკოტრდა.`);
        }
        location.reload();
        return;
    }

    do {
        activePlayerIndex = (activePlayerIndex + 1) % 3;
    } while (players[activePlayerIndex].eliminated || players[activePlayerIndex].finished);
    
    for (let i = 0; i < 3; i++) {
        const card = document.getElementById(`p${i}-card`);
        if (card) {
            card.classList.toggle('active-turn', i === activePlayerIndex);
        }
    }
    
    document.getElementById('turn-indicator').textContent = `ნაბიჯია: მოთამაშე ${activePlayerIndex + 1}`;
    document.getElementById('roll-btn').disabled = false;
}

function updateUI() {
    players.forEach((p, idx) => {
        document.getElementById(`p${idx}-cash`).textContent = p.cash;
        document.getElementById(`p${idx}-laps`).textContent = p.laps;
    });
}

window.onload = initGame;