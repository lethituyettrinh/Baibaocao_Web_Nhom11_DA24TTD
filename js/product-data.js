// Shared editable data for the frontend-only 3CÊM website.
(function () {
    "use strict";

    var store = {
        storeName: "3CÊM Beauty",
        storeBrand: "3CÊM Beauty",
        contact: {
            phone: "0347848827",
            zalo: "0347848827",
            zaloUrl: "https://zalo.me/0347848827",
            email: "lethituyettrinh100305@gmail.com",
            facebook: "https://www.facebook.com/share/1EUuZmuh5Y/?mibextid=wwXIfr"
        },
        bank: {
            bankName: "Vietcombank",
            accountNumber: "1033385029",
            accountHolder: "LE THI TUYET TRINH"
        },
        shipping: {
            freeShippingFrom: 499000,
            label: "Miễn phí vận chuyển cho đơn từ 499K"
        },
        categories: [
            { slug: "sua-rua-mat", label: "Sữa rửa mặt", value: "Sữa rửa mặt" },
            { slug: "tay-trang", label: "Tẩy trang", value: "Tẩy trang" },
            { slug: "tay-te-bao-chet-da-mat", label: "Tẩy tế bào chết da mặt", value: "Tẩy tế bào chết da mặt" },
            { slug: "dac-tri-mun-nam", label: "Đặc trị mụn, nám", value: "Đặc trị mụn, nám" },
            { slug: "duong-am", label: "Dưỡng ẩm", value: "Dưỡng ẩm" },
            { slug: "duong-mat-va-moi", label: "Dưỡng mắt và môi", value: "Dưỡng mắt và môi" },
            { slug: "mat-na", label: "Mặt nạ", value: "Mặt nạ" },
            { slug: "kem-chong-nang", label: "Kem chống nắng", value: "Kem chống nắng" },
            { slug: "dau-goi", label: "Dầu gội", value: "Dầu gội" },
            { slug: "duong-toc", label: "Dưỡng tóc", value: "Dưỡng tóc" },
            { slug: "sua-tam", label: "Sữa tắm", value: "Sữa tắm" },
            { slug: "duong-the", label: "Dưỡng thể", value: "Dưỡng thể" },
            { slug: "tay-long", label: "Tẩy lông", value: "Tẩy lông" },
            { slug: "son-moi", label: "Son môi", value: "Son môi" },
            { slug: "trang-diem", label: "Trang điểm", value: "Trang điểm" },
            { slug: "nuoc-hoa", label: "Nước hoa", value: "Nước hoa" },
            { slug: "dung-cu-lam-dep", label: "Dụng cụ làm đẹp", value: "Dụng cụ làm đẹp" }
        ],
        productGroups: [
            {
                slug: "cham-soc-da",
                label: "Chăm sóc da",
                categories: ["sua-rua-mat", "tay-trang", "tay-te-bao-chet-da-mat", "dac-tri-mun-nam", "duong-am", "duong-mat-va-moi", "mat-na", "kem-chong-nang"]
            },
            {
                slug: "cham-soc-toc",
                label: "Chăm sóc tóc",
                categories: ["dau-goi", "duong-toc"]
            },
            {
                slug: "cham-soc-co-the",
                label: "Chăm sóc cơ thể",
                categories: ["sua-tam", "duong-the", "tay-long"]
            }
        ],
        catalogCategories: ["Tất cả sản phẩm", "Sữa rửa mặt", "Tẩy trang", "Tẩy tế bào chết da mặt", "Đặc trị mụn, nám", "Dưỡng ẩm", "Dưỡng mắt và môi", "Mặt nạ", "Kem chống nắng", "Dầu gội", "Dưỡng tóc", "Sữa tắm", "Dưỡng thể", "Tẩy lông", "Son môi", "Trang điểm", "Nước hoa", "Dụng cụ làm đẹp"],
        discountCodes: [
            { code: "WELCOME10", discountType: "percent", value: 10, minimumOrder: 500000, description: "Giảm 10% cho đơn từ 500.000đ" },
            { code: "FREESHIP", discountType: "shipping", value: 0, minimumOrder: 499000, description: "Miễn phí vận chuyển cho đơn từ 499.000đ" },
            { code: "BEAUTY50", discountType: "amount", value: 50000, minimumOrder: 300000, description: "Giảm 50.000đ cho đơn từ 300.000đ" }
        ],
        products: [],
        combos: [
            {
                slug: "doc-quyen",
                name: "Combo \u0110\u1ed9c quy\u1ec1n",
                brand: "La Roche-Posay",
                image: "images/combo.jpg",
                price: 1300999,
                oldPrice: 2153845,
                discount: 35,
                stock: 20,
                items: [
                    { productId: 19, price: 239000, oldPrice: 389000 },
                    { productId: 8, price: 229000, oldPrice: 359000 },
                    { productId: 34, price: 299000, oldPrice: 499000 },
                    { productId: 49, price: 289000, oldPrice: 419000 },
                    { productId: 72, price: 244999, oldPrice: 487845 }
                ]
            }
        ]
    };

    var productNameProfiles = {
        skincare: ["dịu nhẹ cho da nhạy cảm", "cấp ẩm mềm mượt", "kiểm soát dầu hiệu quả", "phục hồi hàng rào da", "trà xanh thanh lọc", "vitamin C sáng da", "hyaluronic căng mịn", "rau má làm dịu", "không cồn nhẹ nhàng", "chăm sóc hằng ngày"],
        hair: ["phục hồi tóc hư tổn", "cấp ẩm tóc khô", "keratin suôn mượt", "giảm gàu bạc hà", "bưởi cho tóc chắc khỏe", "không sulfate tóc nhuộm", "collagen phồng tóc", "trà xanh kiểm soát dầu", "bơ hạt mỡ mềm tóc", "bảo vệ tóc khỏi nhiệt"],
        makeup: ["hồng đào căng bóng", "đỏ đất thời thượng", "nude hồng tự nhiên", "cam san hô tươi sáng", "trong suốt căng mọng", "đỏ cherry rạng rỡ", "hồng mauve mềm mại", "đỏ rượu quyến rũ", "ánh đào nhẹ nhàng", "berry ngọt ngào"],
        fragrance: ["nữ hương hoa hồng", "unisex cam bergamot", "nam gỗ tuyết tùng", "hoa nhài thanh lịch", "trái cây tươi mát", "vani ấm áp", "hoa mẫu đơn nhẹ nhàng", "trà xanh thư giãn", "hổ phách quyến rũ", "xạ hương tinh tế"],
        tools: ["máy rửa mặt silicon", "bông mút tán nền", "cọ nền đầu dẹt", "bộ cọ mắt cơ bản", "kẹp mi cong tự nhiên", "gương để bàn có đèn", "dụng cụ nặn mụn", "mút rửa mặt cellulose", "lược chải tóc gỡ rối", "băng đô rửa mặt mềm mại"]
    };
    var categoryDefinitions = [
        { slug: "sua-rua-mat", prefix: "Sữa rửa mặt", price: 185000, skinType: "Mọi loại da", profile: "skincare" },
        { slug: "tay-trang", prefix: "Nước tẩy trang Micellar", price: 165000, skinType: "Mọi loại da", profile: "skincare" },
        { slug: "tay-te-bao-chet-da-mat", prefix: "Tẩy tế bào chết da mặt", price: 215000, skinType: "Mọi loại da", profile: "skincare" },
        { slug: "dac-tri-mun-nam", prefix: "Serum hỗ trợ giảm mụn", price: 285000, skinType: "Da dầu", profile: "skincare" },
        { slug: "duong-am", prefix: "Kem dưỡng ẩm phục hồi da", price: 245000, skinType: "Da khô", profile: "skincare" },
        { slug: "duong-mat-va-moi", prefix: "Sản phẩm dưỡng mắt và môi", price: 195000, skinType: "Mọi loại da", profile: "skincare" },
        { slug: "mat-na", prefix: "Mặt nạ chăm sóc da", price: 65000, skinType: "Mọi loại da", profile: "skincare" },
        { slug: "kem-chong-nang", prefix: "Kem chống nắng SPF50+", price: 245000, skinType: "Mọi loại da", profile: "skincare" },
        { slug: "dau-goi", prefix: "Dầu gội", price: 175000, skinType: "Mọi loại tóc", profile: "hair" },
        { slug: "duong-toc", prefix: "Sản phẩm dưỡng tóc", price: 195000, skinType: "Mọi loại tóc", profile: "hair" },
        { slug: "sua-tam", prefix: "Sữa tắm", price: 125000, skinType: "Mọi loại da", profile: "skincare" },
        { slug: "duong-the", prefix: "Sữa dưỡng thể", price: 145000, skinType: "Da thường", profile: "skincare" },
        { slug: "tay-long", prefix: "Sản phẩm tẩy lông", price: 95000, skinType: "Da thường", profile: "skincare" },
        { slug: "son-moi", prefix: "Son môi", price: 165000, skinType: "Mọi loại da", profile: "makeup" },
        { slug: "trang-diem", prefix: "Sản phẩm trang điểm", price: 185000, skinType: "Mọi loại da", profile: "makeup" },
        { slug: "nuoc-hoa", prefix: "Nước hoa", price: 520000, skinType: "Mọi loại da", profile: "fragrance" },
        { slug: "dung-cu-lam-dep", prefix: "Dụng cụ làm đẹp", price: 85000, skinType: "Mọi loại da", profile: "tools" }
    ];
    var productBrands = ["CeraVe", "La Roche-Posay", "Bioderma", "Eucerin", "Simple", "Hada Labo", "The Ordinary", "Some By Mi", "Innisfree", "COSRX", "L'Oréal Paris", "Maybelline", "Vaseline", "Dove", "TRESemmé", "Kérastase", "Laneige", "Mediheal", "Anessa", "Paula's Choice", "Romand", "3CE", "SK-II", "Estée Lauder", "Foreo"];

    var facialCleanserIdentities = [
        { name: "Sữa rửa mặt The Face Shop Herb Day 365 Cleansing Foam Aloe", brand: "The Face Shop" },
        { name: "Sữa rửa mặt Innisfree Bija Trouble Facial Foam 150ml", brand: "Innisfree" },
        { name: "Sữa rửa mặt Eucerin ProACNE Solution Cleansing Foam", brand: "Eucerin" },
        { name: "Sữa rửa mặt Hada Labo Advanced Nourish Hyaluron Cleanser", brand: "Hada Labo" },
        { name: "Sữa rửa mặt Simple Refreshing Facial Wash 150ml", brand: "Simple" },
        { name: "Sữa rửa mặt Senka Perfect Whip Beauty Foam", brand: "Senka" },
        { name: "Sữa rửa mặt SVR Sebiaclear Gel Moussant 200ml", brand: "SVR" },
        { name: "Sữa rửa mặt La Roche-Posay Toleriane Purifying Foaming Cleanser 200ml", brand: "La Roche-Posay" },
        { name: "Sữa rửa mặt CeraVe Hydrating Cleanser", brand: "CeraVe" },
        { name: "Sữa rửa mặt CeraVe Foaming Cleanser", brand: "CeraVe" }
    ];

    // Ảnh sản phẩm hiện có trong Website/images, ánh xạ theo đúng nhóm sản phẩm.
    var productOverrides = {
        11: { name: "Sữa rửa mặt Cetaphil Hydrating Foaming Cream Cleanser 473ml", brand: "Cetaphil", image: "images/csd-2.jpg" },
        12: { name: "Sữa rửa mặt Cetaphil Gentle Skin Cleanser 591ml", brand: "Cetaphil", image: "images/csd-7.jpg" },
        13: { name: "Sữa rửa mặt CeraVe Foaming Facial Cleanser 355ml", brand: "CeraVe", image: "images/csd-8.jpg" },
        14: { name: "Gel rửa mặt SVR Physiopure Gelée Moussante", brand: "SVR", image: "images/csd-10.jpg" },

        21: { name: "Sữa rửa mặt tẩy tế bào chết PHA 5.5 Cleansing Foam", brand: "Byvibes Wonder Bath", image: "images/csd-4.jpg" },
        22: { name: "Gel làm sạch tẩy tế bào chết SVR Sebiaclear Eco Refill 400ml", brand: "SVR", image: "images/csd-6.jpg" },
        23: { name: "Gel rửa mặt sáng da SKIN1004 Madagascar Centella Tone Brightening", brand: "SKIN1004", image: "images/csd-9.jpg" },

        31: { name: "Tinh chất cấp ẩm Medipharm Hydrating B5 Serum", brand: "Medipharm", image: "images/csd-1.jpg" },
        32: { name: "Sữa rửa mặt hỗ trợ da mụn Innisfree Bija Trouble Cleansing Foam", brand: "Innisfree", image: "images/csd-3.png" },
        33: { name: "Gel rửa mặt hỗ trợ kiểm soát dầu Simple Daily Skin Detox", brand: "Simple", image: "images/csd-5.jpg" },
        34: { name: "Tinh chất La Roche-Posay Pure Niacinamide 10 Serum", brand: "La Roche-Posay", image: "images/dd-6.jpg" },
        35: { name: "Tinh chất Sulwhasoo First Care Activating Serum VI", brand: "Sulwhasoo", image: "images/km-1.jpg" },

        41: { name: "Kem dưỡng CNP Laboratory Propolis Ampule Active Shot Cream", brand: "CNP Laboratory", image: "images/dd-1.jpg" },
        42: { name: "Kem dưỡng sáng da V7 Toning Bright Cream", brand: "V7", image: "images/dd-2.jpg" },
        43: { name: "Kem dưỡng ẩm Embryolisse Lait-Crème Concentré", brand: "Embryolisse", image: "images/dd-5.jpg" },
        51: { name: "Kem dưỡng mắt Estée Lauder Advanced Night Repair Eye", brand: "Estée Lauder", image: "images/dd-3.jpg" },
        71: { name: "Kem chống nắng SKIN1004 Madagascar Centella Air-Fit Suncream Plus", brand: "SKIN1004", image: "images/dd-4.png" },

        81: { name: "Dầu gội Olexrs Hair Salon Argan Oil Nourishing Shampoo", brand: "Olexrs", image: "images/cst-1.jpg" },
        82: { name: "Dầu gội Head & Shoulders Clinical Strength Dandruff Defense", brand: "Head & Shoulders", image: "images/cst-3.jpg" },
        83: { name: "Bộ gội xả TIGI Bed Head Recovery", brand: "TIGI", image: "images/cst-4.jpg" },
        84: { name: "Bộ gội xả TIGI Bed Head Resurrection", brand: "TIGI", image: "images/cst-5.jpg" },
        85: { name: "Dầu gội Tsubaki Premium Moist & Repair", brand: "Tsubaki", image: "images/cst-6.jpg" },
        86: { name: "Dầu gội Fanola Nutri Care Restructuring Shampoo", brand: "Fanola", image: "images/cst-7.jpg" },
        91: { name: "Lược nhuộm tóc Black Ginseng Hair Dye Comb", brand: "Black Ginseng", image: "images/cst-2.png" },
        92: { name: "Mặt nạ tóc Shiseido Fino Premium Touch", brand: "Shiseido", image: "images/cst-8.jpg" },
        93: { name: "Mặt nạ phục hồi tóc Fanola Nutri Care", brand: "Fanola", image: "images/cst-9.jpg" },

        101: { name: "Gel tắm SVR Topialyse Gel Lavant", brand: "SVR", image: "images/csd-11.jpg" },
        102: { name: "Sữa tắm Bath & Body Works A Thousand Wishes", brand: "Bath & Body Works", image: "images/km-6.jpg" },

        131: { name: "Son tint Juicy Fit", brand: "FOIF", image: "images/km-2.png" },
        132: { name: "Son kem lì V6 Firenze Negron", brand: "Firenze", image: "images/km-3.jpg" },
        133: { name: "Son dưỡng màu Merzy LB1 Hồng Sữa Đào", brand: "Merzy", image: "images/km-4.jpg" },

        141: { name: "Kem nền Catrice HD Liquid Coverage 010 Light Beige", brand: "Catrice", image: "images/td-1.jpg" },
        142: { name: "Kem nền Maybelline Fit Me Matte + Poreless 112", brand: "Maybelline", image: "images/td-2.jpg" },
        143: { name: "Phấn nước Green Cushion", brand: "K-Beauty", image: "images/td-3.jpg" },
        144: { name: "Kem nền Catrice True Skin Hydrating Foundation", brand: "Catrice", image: "images/td-4.jpg" },
        145: { name: "Kem lót Catrice Poreless Blur & Oil-Control Primer", brand: "Catrice", image: "images/td-5.jpg" },
        146: { name: "Bảng tạo khối và bắt sáng Chocolate Duo", brand: "I Heart Revolution", image: "images/td-6.jpg" },
        147: { name: "Phấn nước Gila8 Cushion", brand: "Gila8", image: "images/td-7.jpg" },
        148: { name: "Phấn nước Missha Magic Cushion Moist Up", brand: "Missha", image: "images/td-8.jpg" },
        149: { name: "Bảng phấn mắt Sivanna Colors You Meet Love", brand: "Sivanna Colors", image: "images/td-9.jpg" },
        150: { name: "Phấn phủ Catrice All Matt Plus Shine Control", brand: "Catrice", image: "images/td-10.jpg" },

        151: { name: "Nước hoa Calvin Klein CK One", brand: "Calvin Klein", image: "images/nh-.jpg" },
        152: { name: "Nước hoa Marc Jacobs Daisy", brand: "Marc Jacobs", image: "images/nh-2 (2).jpg" },
        153: { name: "Nước hoa Burberry Her Eau de Parfum", brand: "Burberry", image: "images/nh-3.jpg" },
        154: { name: "Nước hoa Jo Malone English Pear & Freesia Cologne", brand: "Jo Malone", image: "images/nh-4.jpg" },
        155: { name: "Nước hoa Lancôme La Vie Est Belle", brand: "Lancôme", image: "images/nh-5.jpg" },
        156: { name: "Nước hoa Versace Bright Crystal", brand: "Versace", image: "images/nh-6.jpg" },
        157: { name: "Nước hoa Gucci Bloom", brand: "Gucci", image: "images/nh-7.jpg" },
        158: { name: "Nước hoa Yves Saint Laurent Libre", brand: "Yves Saint Laurent", image: "images/nh-8.jpg" },
        159: { name: "Nước hoa Chanel Coco Mademoiselle", brand: "Chanel", image: "images/nh-9.jpg" },
        160: { name: "Nước hoa Miss Dior Eau de Parfum", brand: "Dior", image: "images/nh-10.jpg" },

        161: { name: "Bông tẩy trang Ceiba Tree 100% Cotton 140 miếng", brand: "Ceiba Tree", image: "images/pk-1.jpg" },
        162: { name: "Dao tỉa chân mày Kai Groom", brand: "Kai", image: "images/pk-2.jpg" },
        163: { name: "Dụng cụ bấm mi tay cầm pastel", brand: "Beauty Tools", image: "images/pk-3.jpg" },
        164: { name: "Bông trang điểm Make Up Cotton 200 miếng", brand: "Line Friends", image: "images/pk-4.jpg" },
        165: { name: "Miếng dán mí Vacosi Water Wonder", brand: "Vacosi", image: "images/pk-5.jpg" },
        166: { name: "Bông mút trang điểm Kai Makeup Rubber Puff 30 miếng", brand: "Kai", image: "images/pk-6.jpg" },
        167: { name: "Mi giả Vacosi 4D Pro Eyelashes", brand: "Vacosi", image: "images/pk-7.jpg" },
        168: { name: "Máy rửa mặt WellDerma Cleansing Fish", brand: "WellDerma", image: "images/pk-8.jpg" },
        169: { name: "Nhíp gắp mi cong bằng thép không gỉ", brand: "Beauty Tools", image: "images/pk-9.jpg" },
        170: { name: "Dụng cụ bấm mi Shiseido 213", brand: "Shiseido", image: "images/km-5.jpg" },

        // Ảnh packshot nền trắng được đối chiếu theo đúng tên và nhóm sản phẩm.
        15: { name: "Nước tẩy trang Bioderma Sensibio H2O 500ml", brand: "Bioderma", image: "images/web-product-15.jpg" },
        16: { name: "Nước tẩy trang Garnier Micellar Cleansing Water 400ml", brand: "Garnier", image: "images/web-product-16.jpg" },
        17: { name: "Nước tẩy trang L'Oréal Paris Micellar Water 3-in-1 Refreshing 400ml", brand: "L'Oréal Paris", image: "images/web-product-17.jpg" },
        18: { name: "Nước tẩy trang Simple Kind To Skin Micellar Cleansing Water 400ml", brand: "Simple", image: "images/web-product-18.jpg" },
        19: { name: "Nước tẩy trang La Roche-Posay Micellar Water Ultra Sensitive Skin 400ml", brand: "La Roche-Posay", image: "images/web-product-19.jpg" },
        20: { name: "Nước tẩy trang Cocoon Bí Đao 500ml", brand: "Cocoon", image: "images/web-product-20.jpg" },
        24: { name: "Dung dịch tẩy tế bào chết Paula's Choice Skin Perfecting 2% BHA", brand: "Paula's Choice", image: "images/web-product-24.jpg" },
        25: { name: "Tinh chất tẩy tế bào chết The Ordinary AHA 30% + BHA 2%", brand: "The Ordinary", image: "images/web-product-25.jpg" },
        26: { name: "Tinh chất tẩy tế bào chết COSRX BHA Blackhead Power Liquid", brand: "COSRX", image: "images/web-product-26.jpg" },
        27: { name: "Miếng tẩy tế bào chết Some By Mi AHA BHA PHA 30 Days Miracle", brand: "Some By Mi", image: "images/web-product-27.jpg" },
        28: { name: "Gel tẩy tế bào chết Cure Natural Aqua Gel", brand: "Cure", image: "images/web-product-28.jpg" },
        29: { name: "Mặt nạ đất sét tẩy tế bào chết Innisfree Super Volcanic Pore Clay Mask 2X", brand: "Innisfree", image: "images/web-product-29.jpg" },
        30: { name: "Tẩy tế bào chết St. Ives Fresh Skin Apricot Scrub", brand: "St. Ives", image: "images/web-product-30.jpg" },
        36: { name: "Tinh chất The Ordinary Niacinamide 10% + Zinc 1%", brand: "The Ordinary", image: "images/web-product-36.jpg" },
        37: { name: "Kem hỗ trợ giảm mụn La Roche-Posay Effaclar Duo Plus", brand: "La Roche-Posay", image: "images/web-product-37.png" },
        38: { name: "Tinh chất Eucerin ProACNE A.I. Clearing Treatment", brand: "Eucerin", image: "images/web-product-38.jpg" },
        39: { name: "Tinh chất Some By Mi AHA BHA PHA 30 Days Miracle Serum", brand: "Some By Mi", image: "images/web-product-39.jpg" },
        40: { name: "Tinh chất Kiehl's Clearly Corrective Dark Spot Solution", brand: "Kiehl's", image: "images/web-product-40.jpg" },
        44: { name: "Kem dưỡng ẩm CeraVe Moisturizing Cream", brand: "CeraVe", image: "images/web-product-44.jpg" },
        45: { name: "Gel dưỡng ẩm Neutrogena Hydro Boost Water Gel", brand: "Neutrogena", image: "images/web-product-45.jpg" },
        46: { name: "Kem dưỡng ẩm Clinique Moisture Surge 100H", brand: "Clinique", image: "images/web-product-46.jpg" },
        47: { name: "Kem dưỡng Laneige Water Bank Blue Hyaluronic Cream", brand: "Laneige", image: "images/web-product-47.jpg" },
        48: { name: "Kem dưỡng Bioderma Atoderm Crème Ultra", brand: "Bioderma", image: "images/web-product-48.jpg" },
        49: { name: "Kem dưỡng La Roche-Posay Toleriane Sensitive Cream", brand: "La Roche-Posay", image: "images/web-product-49.jpg" },
        50: { name: "Kem dưỡng COSRX Advanced Snail 92 All In One Cream", brand: "COSRX", image: "images/web-product-50.jpg" },
        52: { name: "Mặt nạ ngủ môi Laneige Lip Sleeping Mask Berry", brand: "Laneige", image: "images/web-product-52.jpg" },
        53: { name: "Son dưỡng Vaseline Lip Therapy Rosy Lips", brand: "Vaseline", image: "images/web-product-53.jpg" },
        54: { name: "Son dưỡng Dior Addict Lip Glow 001 Pink", brand: "Dior", image: "images/web-product-54.jpg" },
        55: { name: "Kem dưỡng mắt Kiehl's Creamy Eye Treatment with Avocado", brand: "Kiehl's", image: "images/web-product-55.jpg" },
        56: { name: "Tinh chất mắt The Ordinary Caffeine Solution 5% + EGCG", brand: "The Ordinary", image: "images/web-product-56.jpg" },
        57: { name: "Kem mắt Estée Lauder Advanced Night Repair Eye Gel-Crème", brand: "Estée Lauder", image: "images/web-product-57.jpg" },
        58: { name: "Tinh chất mắt Innisfree Green Tea Hyaluronic Eye & Face Ball", brand: "Innisfree", image: "images/web-product-58.jpg" },
        59: { name: "Son dưỡng Bioderma Atoderm Lip Stick", brand: "Bioderma", image: "images/web-product-59.jpg" },
        60: { name: "Son dưỡng Nivea Original Care Lip Balm", brand: "Nivea", image: "images/web-product-60.jpg" },
        61: { name: "Mặt nạ Mediheal N.M.F Aquaring Ampoule Mask EX", brand: "Mediheal", image: "images/web-product-61.jpg" },
        62: { name: "Mặt nạ Innisfree My Real Squeeze Mask Green Tea", brand: "Innisfree", image: "images/web-product-62.jpg" },
        63: { name: "Mặt nạ ngủ Laneige Water Sleeping Mask EX", brand: "Laneige", image: "images/web-product-63.jpg" },
        64: { name: "Mặt nạ Kiehl's Rare Earth Deep Pore Cleansing Masque", brand: "Kiehl's", image: "images/web-product-64.jpg" },
        65: { name: "Mặt nạ L'Oréal Paris Revitalift Crystal Micro-Essence", brand: "L'Oréal Paris", image: "images/web-product-65.jpg" },
        66: { name: "Mặt nạ Some By Mi Real Cica Calming Care", brand: "Some By Mi", image: "images/web-product-66.jpg" },
        67: { name: "Mặt nạ SK-II Facial Treatment Mask", brand: "SK-II", image: "images/web-product-67.jpg" },
        68: { name: "Mặt nạ Naruko Tea Tree Shine Control & Blemish Clear", brand: "Naruko", image: "images/web-product-68.jpg" },
        69: { name: "Mặt nạ The Face Shop Real Nature Mask Rice", brand: "The Face Shop", image: "images/web-product-69.jpg" },
        70: { name: "Mặt nạ Biodance Bio-Collagen Real Deep Mask", brand: "Biodance", image: "images/web-product-70.jpg" },
        72: { name: "Kem chống nắng La Roche-Posay Anthelios UVMune 400 Invisible Fluid SPF50+", brand: "La Roche-Posay", image: "images/web-product-72.jpg" },
        73: { name: "Sữa chống nắng Anessa Perfect UV Sunscreen Skincare Milk SPF50+", brand: "Anessa", image: "images/web-product-73.jpg" },
        74: { name: "Kem chống nắng Bioré UV Aqua Rich Watery Essence SPF50+", brand: "Bioré", image: "images/web-product-74.jpg" },
        75: { name: "Kem chống nắng Eucerin Sun Oil Control Dry Touch SPF50+", brand: "Eucerin", image: "images/web-product-75.jpg" },
        76: { name: "Tinh chất chống nắng SKIN1004 Hyalu-Cica Water-Fit Sun Serum SPF50+", brand: "SKIN1004", image: "images/web-product-76.jpg" },
        77: { name: "Kem chống nắng Beauty of Joseon Relief Sun Rice + Probiotics SPF50+", brand: "Beauty of Joseon", image: "images/web-product-77.jpg" },
        78: { name: "Kem chống nắng Vichy Capital Soleil UV-Age Daily SPF50+", brand: "Vichy", image: "images/web-product-78.jpg" },
        79: { name: "Kem chống nắng Bioderma Photoderm Aquafluide SPF50+", brand: "Bioderma", image: "images/web-product-79.jpg" },
        80: { name: "Kem chống nắng Nivea Sun Protect & Moisture SPF50+", brand: "Nivea", image: "images/web-product-80.jpg" },
        87: { name: "Dầu gội Kérastase Nutritive Bain Satin", brand: "Kérastase", image: "images/web-product-87.jpg" },
        88: { name: "Dầu gội L'Oréal Professionnel Absolut Repair", brand: "L'Oréal Professionnel", image: "images/web-product-88.jpg" },
        89: { name: "Dầu gội Dove Intensive Repair", brand: "Dove", image: "images/web-product-89.jpg" },
        90: { name: "Dầu gội TRESemmé Keratin Smooth", brand: "TRESemmé", image: "images/web-product-90.jpg" },
        94: { name: "Dầu xả Olaplex No.5 Bond Maintenance", brand: "Olaplex", image: "images/web-product-94.jpg" },
        95: { name: "Dầu dưỡng tóc Kérastase Elixir Ultime L'Huile Originale", brand: "Kérastase", image: "images/web-product-95.jpg" },
        96: { name: "Tinh chất dưỡng tóc Mise en Scène Perfect Serum Original", brand: "Mise en Scène", image: "images/web-product-96.jpg" },
        97: { name: "Dầu dưỡng tóc Moroccanoil Treatment Original", brand: "Moroccanoil", image: "images/web-product-97.jpg" },
        98: { name: "Dầu dưỡng tóc L'Oréal Elseve Extraordinary Oil", brand: "L'Oréal Paris", image: "images/web-product-98.jpg" },
        99: { name: "Mặt nạ tóc Tsubaki Premium Repair Mask", brand: "Tsubaki", image: "images/web-product-99.jpg" },
        100: { name: "Dầu xả Pantene 3 Minute Miracle", brand: "Pantene", image: "images/web-product-100.jpg" },
        103: { name: "Sữa tắm Dove Deeply Nourishing Body Wash", brand: "Dove", image: "images/web-product-103.jpg" },
        104: { name: "Sữa tắm Olay Ultra Moisture Shea Butter", brand: "Olay", image: "images/web-product-104.jpg" },
        105: { name: "Sữa tắm Bath & Body Works Japanese Cherry Blossom", brand: "Bath & Body Works", image: "images/web-product-105.jpg" },
        106: { name: "Sữa tắm The Body Shop British Rose", brand: "The Body Shop", image: "images/web-product-106.jpg" },
        107: { name: "Sữa tắm Nivea Creme Soft", brand: "Nivea", image: "images/web-product-107.jpg" },
        108: { name: "Gel tắm Bioderma Atoderm Gel Douche", brand: "Bioderma", image: "images/web-product-108.jpg" },
        109: { name: "Dầu tắm L'Occitane Almond Shower Oil", brand: "L'Occitane", image: "images/web-product-109.jpg" },
        110: { name: "Sữa tắm Cetaphil Ultra Gentle Body Wash", brand: "Cetaphil", image: "images/web-product-110.jpg" },
        111: { name: "Dưỡng thể Vaseline Healthy Bright Gluta-Hya Serum Burst Lotion", brand: "Vaseline", image: "images/web-product-111.jpg" },
        112: { name: "Dưỡng thể Nivea Extra Bright C&E Vitamin Lotion", brand: "Nivea", image: "images/web-product-112.jpg" },
        113: { name: "Sữa dưỡng thể CeraVe Moisturizing Lotion", brand: "CeraVe", image: "images/web-product-113.jpg" },
        114: { name: "Sữa dưỡng thể Aveeno Daily Moisturizing Lotion", brand: "Aveeno", image: "images/web-product-114.jpg" },
        115: { name: "Sữa dưỡng thể Eucerin Advanced Repair Lotion", brand: "Eucerin", image: "images/web-product-115.jpg" },
        116: { name: "Kem dưỡng thể Dove Body Love Beauty Cream", brand: "Dove", image: "images/web-product-116.jpg" },
        117: { name: "Dưỡng thể Bath & Body Works A Thousand Wishes", brand: "Bath & Body Works", image: "images/web-product-117.jpg" },
        118: { name: "Bơ dưỡng thể The Body Shop Shea Body Butter", brand: "The Body Shop", image: "images/web-product-118.jpg" },
        119: { name: "Dưỡng thể Palmer's Cocoa Butter Formula", brand: "Palmer's", image: "images/web-product-119.jpg" },
        120: { name: "Dưỡng thể Vaseline Intensive Care Cocoa Radiant", brand: "Vaseline", image: "images/web-product-120.jpg" },
        121: { name: "Kem tẩy lông Veet dành cho da thường", brand: "Veet", image: "images/web-product-121.jpg" },
        122: { name: "Kem tẩy lông Veet dành cho da nhạy cảm", brand: "Veet", image: "images/web-product-122.jpg" },
        123: { name: "Kem tẩy lông Veet Men", brand: "Veet Men", image: "images/web-product-123.jpg" },
        124: { name: "Kem tẩy lông Cleo Avocado", brand: "Cleo", image: "images/web-product-124.jpg" },
        125: { name: "Kem tẩy lông Nair Aloe & Lanolin", brand: "Nair", image: "images/web-product-125.jpg" },
        126: { name: "Kem tẩy lông Kracie Epilat", brand: "Kracie Epilat", image: "images/web-product-126.jpg" },
        127: { name: "Kem tẩy lông Velvet Sensitive Skin", brand: "Velvet", image: "images/web-product-127.jpg" },
        128: { name: "Kem tẩy lông Eveline Just Epil", brand: "Eveline Cosmetics", image: "images/web-product-128.jpg" },
        129: { name: "Kem tẩy lông Byphasse Silk Extract", brand: "Byphasse", image: "images/web-product-129.jpg" },
        130: { name: "Kem tẩy lông Balea Sensitive Skin", brand: "Balea", image: "images/web-product-130.jpg" },
        134: { name: "Son Romand Juicy Lasting Tint 07 Jujube", brand: "Romand", image: "images/web-product-134.jpg" },
        135: { name: "Son 3CE Velvet Lip Tint Daffodil", brand: "3CE", image: "images/web-product-135.webp" },
        136: { name: "Son MAC Matte Lipstick Ruby Woo", brand: "MAC", image: "images/web-product-136.jpg" },
        137: { name: "Son Maybelline SuperStay Matte Ink 20 Pioneer", brand: "Maybelline", image: "images/web-product-137.jpg" },
        138: { name: "Son Black Rouge Air Fit Velvet Tint A12", brand: "Black Rouge", image: "images/web-product-138.jpg" },
        139: { name: "Son Dior Addict Lip Glow 001 Pink", brand: "Dior", image: "images/web-product-139.jpg" },
        140: { name: "Son Peripera Ink Velvet 17 Rosy Nude", brand: "Peripera", image: "images/web-product-140.jpg" }
    };

    // Every category definition expands to ten individually addressable product objects.
    store.products = categoryDefinitions.reduce(function (allProducts, definition, categoryIndex) {
        var category = store.categories.find(function (item) { return item.slug === definition.slug; });
        return allProducts.concat(productNameProfiles[definition.profile].map(function (suffix, productIndex) {
            var id = categoryIndex * 10 + productIndex + 1;
            var price = definition.price + productIndex * 22000;
            var cleanserIdentity = definition.slug === "sua-rua-mat" ? facialCleanserIdentities[productIndex] : null;
            var productOverride = productOverrides[id] || null;
            return {
                id: id,
                name: productOverride ? productOverride.name : cleanserIdentity ? cleanserIdentity.name : definition.prefix + " " + suffix,
                brand: productOverride ? productOverride.brand : cleanserIdentity ? cleanserIdentity.brand : productBrands[(categoryIndex * 3 + productIndex) % productBrands.length],
                category: category.value,
                subcategory: category.label,
                price: price,
                oldPrice: price + 55000 + (productIndex % 3) * 10000,
                discount: 10 + productIndex % 11,
                image: productOverride ? productOverride.image : definition.slug === "sua-rua-mat" ? "images/srm-" + (productIndex + 1) + ".jpg" : "",
                description: definition.prefix + " " + suffix + ". Sản phẩm mẫu phù hợp cho chu trình chăm sóc và làm đẹp hằng ngày.",
                benefits: category.label,
                ingredients: "Thông tin thành phần tham khảo, vui lòng kiểm tra bao bì chính thức trước khi sử dụng.",
                usage: "Sử dụng theo hướng dẫn trên bao bì và thử trước trên vùng da nhỏ nếu cần.",
                skinType: definition.skinType,
                rating: Number((4.5 + productIndex % 5 * 0.1).toFixed(1)),
                reviewCount: 35 + productIndex * 17 + categoryIndex * 3,
                sold: 120 + productIndex * 61 + categoryIndex * 19,
                badge: ["Bán chạy", "Mới", "Ưu đãi"][productIndex % 3],
                stock: 12 + (productIndex * 7 + categoryIndex) % 42,
                benefit: category.label,
                createdAt: "2026-07-" + String((id - 1) % 28 + 1).padStart(2, "0")
            };
        }));
    }, []);

    var brandDiscountProductIds = [13, 15, 19, 25, 29, 36, 47, 67];
    store.products.forEach(function (product) {
        if (brandDiscountProductIds.indexOf(product.id) !== -1) {
            product.discount = 30;
        }
    });

    function getValue(path) {
        return path.split(".").reduce(function (value, key) {
            return value && value[key];
        }, store);
    }

    function bindStoreData() {
        document.querySelectorAll("[data-store-field]").forEach(function (element) {
            var value = getValue(element.dataset.storeField);
            if (value !== undefined) { element.textContent = value; }
        });
        document.querySelectorAll("[data-store-href]").forEach(function (element) {
            var value = getValue(element.dataset.storeHref);
            if (value !== undefined) { element.href = value; }
        });
        document.querySelectorAll("[data-store-copy]").forEach(function (element) {
            var value = getValue(element.dataset.storeCopy);
            if (value !== undefined) { element.dataset.copy = value; }
        });
    }

    window.StoreData = store;
    document.addEventListener("DOMContentLoaded", bindStoreData);
})();
