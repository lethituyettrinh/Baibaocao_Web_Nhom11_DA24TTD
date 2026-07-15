// =====================================================================
// 3CÊM - Trang chi tiết sản phẩm
// Dữ liệu tại chỗ, không API, không Local Storage / Session Storage.
// =====================================================================

(function () {
    "use strict";

    var galleryIndex = 0;
    var currentGallery = [];
    var currentProduct = null;
    var PLACEHOLDER_IMAGE = "assets/images/products/placeholder-product.svg";


    function formatCurrency(value) {
        if (window.ThreeCemBeauty && typeof window.ThreeCemBeauty.formatCurrency === "function") {
            return window.ThreeCemBeauty.formatCurrency(value);
        }
        return Number(value || 0).toLocaleString("vi-VN") + "đ";
    }

    function showToast(message) {
        if (window.ThreeCemBeauty && typeof window.ThreeCemBeauty.showToast === "function") {
            window.ThreeCemBeauty.showToast(message);
        }
    }

    function getProductById(id) {
        var products = window.StoreData && Array.isArray(window.StoreData.products) ? window.StoreData.products : [];
        return products.find(function (product) {
            return Number(product.id) === Number(id);
        }) || null;
    }

    function getDefaultHighlights(product) {
        var fourthHighlight = product.skinType && product.skinType !== "Mọi loại da" ? "Hợp " + product.skinType.toLowerCase() : "Dễ sử dụng";
        return [product.benefit || "Chăm sóc hiệu quả", "Công thức dịu nhẹ", "Chính hãng", fourthHighlight];
    }

    // Nội dung được phân theo đúng danh mục để mỗi trang chi tiết luôn phù hợp với sản phẩm đang xem.
    var productDetailProfiles = {
        "sua-rua-mat": {
            description: "Làm sạch bụi bẩn, dầu thừa và cặn bám hằng ngày theo cách dịu nhẹ, giúp làn da giữ cảm giác tươi thoáng và ẩm mịn sau khi rửa.",
            benefitsList: ["Làm sạch dịu nhẹ, hạn chế cảm giác căng khô", "Hỗ trợ loại bỏ bã nhờn và tạp chất hằng ngày", "Phù hợp dùng trong chu trình sáng và tối", "Kết cấu dễ tạo bọt, dễ làm sạch với nước"],
            mainBenefit: "Làm sạch dịu nhẹ và duy trì da ẩm mịn",
            concern: "Bụi bẩn, dầu thừa và cảm giác da kém tươi",
            ingredients: "Công thức làm sạch dịu nhẹ kết hợp chất giữ ẩm, hỗ trợ da sạch thoáng mà vẫn dễ chịu. Vui lòng xem bao bì thực tế để biết bảng thành phần đầy đủ.",
            usageSteps: ["Làm ướt mặt bằng nước", "Lấy lượng vừa đủ ra lòng bàn tay", "Tạo bọt và massage nhẹ nhàng", "Rửa sạch lại với nước", "Dùng đều đặn sáng và tối"],
            audienceLabel: "Loại da phù hợp"
        },
        "tay-trang": {
            description: "Nước tẩy trang hỗ trợ làm sạch lớp trang điểm, kem chống nắng và bụi bẩn trên da, để da sẵn sàng cho các bước làm sạch tiếp theo.",
            benefitsList: ["Làm sạch lớp trang điểm và kem chống nắng", "Hỗ trợ cuốn đi bụi bẩn, dầu thừa trên bề mặt da", "Cảm giác nhẹ nhàng, tiện lợi cho bước làm sạch đầu tiên", "Phù hợp sử dụng trước sữa rửa mặt"],
            mainBenefit: "Làm sạch lớp trang điểm và tạp chất",
            concern: "Cặn trang điểm, kem chống nắng và bụi bẩn",
            ingredients: "Dung dịch làm sạch micellar kết hợp thành phần cấp ẩm hỗ trợ da dễ chịu sau khi tẩy trang. Vui lòng xem bao bì thực tế để biết bảng thành phần đầy đủ.",
            usageSteps: ["Thấm sản phẩm vào bông tẩy trang", "Lau nhẹ vùng mặt và cổ", "Giữ vài giây ở vùng trang điểm đậm", "Lặp lại đến khi bông sạch", "Rửa mặt lại với sữa rửa mặt phù hợp"],
            audienceLabel: "Loại da phù hợp"
        },
        "tay-te-bao-chet-da-mat": {
            description: "Hỗ trợ loại bỏ lớp da chết trên bề mặt, giúp da mịn màng và thông thoáng hơn để các bước dưỡng da tiếp theo phát huy hiệu quả tốt hơn.",
            benefitsList: ["Hỗ trợ làm sạch tế bào chết trên bề mặt da", "Giúp da mịn và tươi sáng hơn", "Cải thiện cảm giác da sần, xỉn màu", "Dùng định kỳ để duy trì bề mặt da thông thoáng"],
            mainBenefit: "Làm mịn bề mặt và hỗ trợ da tươi sáng",
            concern: "Da sần, xỉn màu và bề mặt kém mịn",
            ingredients: "Công thức tẩy tế bào chết được thiết kế cho da mặt. Vui lòng xem bao bì chính thức để kiểm tra thành phần và tần suất phù hợp với làn da của bạn.",
            usageSteps: ["Làm sạch và lau khô da", "Lấy lượng vừa đủ", "Thoa hoặc massage theo hướng dẫn bao bì", "Tránh vùng da nhạy cảm quanh mắt", "Dùng 1–2 lần mỗi tuần và dưỡng ẩm sau đó"],
            audienceLabel: "Loại da phù hợp"
        },
        "dac-tri-mun-nam": {
            description: "Tinh chất chăm sóc chuyên sâu giúp bổ sung dưỡng chất cho da đang gặp vấn đề, hỗ trợ bề mặt da trông cân bằng và khỏe khoắn hơn khi dùng đều đặn.",
            benefitsList: ["Chăm sóc chuyên sâu cho vùng da có vấn đề", "Hỗ trợ da trông đều màu và cân bằng hơn", "Kết cấu tinh chất thấm nhanh, dễ kết hợp routine", "Phù hợp dùng sau bước làm sạch và cân bằng da"],
            mainBenefit: "Chăm sóc chuyên sâu và hỗ trợ da cân bằng",
            concern: "Da có mụn, thâm hoặc bề mặt kém đều màu",
            ingredients: "Tinh chất với các thành phần chăm sóc da chuyên sâu. Vui lòng kiểm tra bao bì chính thức, thử trước trên vùng da nhỏ và tham khảo hướng dẫn sử dụng của thương hiệu.",
            usageSteps: ["Làm sạch và cân bằng da", "Lấy 2–3 giọt tinh chất", "Thoa đều lên vùng cần chăm sóc", "Vỗ nhẹ để sản phẩm thẩm thấu", "Dưỡng ẩm và dùng kem chống nắng vào ban ngày"],
            audienceLabel: "Loại da phù hợp"
        },
        "duong-am": {
            description: "Kem dưỡng giúp bổ sung và duy trì độ ẩm cần thiết, mang lại cảm giác da mềm mại, dễ chịu và hỗ trợ hàng rào bảo vệ da hằng ngày.",
            benefitsList: ["Bổ sung độ ẩm, giúp da mềm mại hơn", "Hỗ trợ hạn chế cảm giác khô căng", "Giúp khóa ẩm sau các bước tinh chất", "Kết cấu dễ dùng trong chu trình ngày và đêm"],
            mainBenefit: "Cấp ẩm và hỗ trợ hàng rào bảo vệ da",
            concern: "Da khô, thiếu ẩm hoặc dễ căng rát",
            ingredients: "Công thức dưỡng ẩm với thành phần làm mềm và giữ nước cho da. Vui lòng xem bao bì thực tế để biết bảng thành phần đầy đủ.",
            usageSteps: ["Làm sạch da và dùng toner/serum", "Lấy lượng kem vừa đủ", "Chấm đều lên mặt và cổ", "Massage nhẹ theo chiều từ trong ra ngoài", "Dùng sáng và tối theo nhu cầu da"],
            audienceLabel: "Loại da phù hợp"
        },
        "duong-mat-va-moi": {
            description: "Sản phẩm chăm sóc dành cho vùng da mắt và môi, hỗ trợ duy trì cảm giác mềm mại, ẩm mượt cho những vùng da mỏng manh cần được nâng niu.",
            benefitsList: ["Chăm sóc dịu nhẹ cho vùng da mắt và môi", "Hỗ trợ duy trì độ ẩm, giảm cảm giác khô ráp", "Kết cấu tiện lợi cho bước dưỡng hằng ngày", "Dễ kết hợp trước khi trang điểm hoặc trước khi ngủ"],
            mainBenefit: "Dưỡng ẩm cho vùng mắt và môi",
            concern: "Vùng da mắt, môi khô hoặc thiếu mềm mại",
            ingredients: "Công thức chăm sóc chuyên biệt cho vùng mắt và môi. Vui lòng xem hướng dẫn trên bao bì để lựa chọn cách dùng phù hợp.",
            usageSteps: ["Làm sạch vùng da cần chăm sóc", "Lấy lượng sản phẩm rất nhỏ", "Chấm nhẹ quanh mắt hoặc trên môi", "Vỗ nhẹ, không chà xát mạnh", "Dùng hằng ngày theo hướng dẫn bao bì"],
            audienceLabel: "Vùng da phù hợp"
        },
        "mat-na": {
            description: "Mặt nạ là bước chăm sóc bổ sung giúp làn da có khoảng thời gian thư giãn, hỗ trợ cấp ẩm và mang lại cảm giác mềm mịn, tươi tắn hơn.",
            benefitsList: ["Bổ sung độ ẩm cho da trong thời gian ngắn", "Tạo cảm giác thư giãn cho chu trình chăm sóc", "Hỗ trợ da mềm mại và tươi tắn", "Dễ kết hợp 2–3 lần mỗi tuần"],
            mainBenefit: "Cấp ẩm và thư giãn cho làn da",
            concern: "Da thiếu ẩm, thiếu sức sống hoặc cần chăm sóc bổ sung",
            ingredients: "Mặt nạ với thành phần dưỡng da phù hợp cho việc chăm sóc định kỳ. Vui lòng kiểm tra bao bì để biết thời gian đắp và bảng thành phần đầy đủ.",
            usageSteps: ["Làm sạch da trước khi dùng", "Đắp hoặc thoa mặt nạ theo hướng dẫn", "Thư giãn trong thời gian khuyến nghị", "Gỡ/rửa sạch phần sản phẩm còn lại", "Tiếp tục serum và kem dưỡng"],
            audienceLabel: "Loại da phù hợp"
        },
        "kem-chong-nang": {
            description: "Kem chống nắng hỗ trợ bảo vệ da trước tác động của ánh nắng hằng ngày, đồng thời giúp chu trình dưỡng da buổi sáng được trọn vẹn hơn.",
            benefitsList: ["Hỗ trợ bảo vệ da trước tia UV hằng ngày", "Kết cấu tiện lợi cho bước dưỡng sáng", "Giúp da sẵn sàng trước khi trang điểm", "Cần thoa lại khi hoạt động ngoài trời kéo dài"],
            mainBenefit: "Hỗ trợ bảo vệ da trước ánh nắng",
            concern: "Tác động của tia UV và môi trường bên ngoài",
            ingredients: "Công thức chống nắng SPF phù hợp sử dụng ban ngày. Vui lòng xem bao bì để biết chỉ số chống nắng và hướng dẫn thoa lại của từng sản phẩm.",
            usageSteps: ["Dùng sau bước dưỡng ẩm buổi sáng", "Lấy lượng đủ cho mặt và cổ", "Thoa đều trước khi ra nắng 15–20 phút", "Thoa lại sau 2–3 giờ khi ở ngoài trời", "Dùng hằng ngày kể cả khi trang điểm"],
            audienceLabel: "Loại da phù hợp"
        },
        "dau-goi": {
            description: "Dầu gội làm sạch da đầu và tóc nhẹ nhàng, giúp mái tóc trông bồng bềnh, mềm mượt và tràn đầy sức sống khi sử dụng thường xuyên.",
            benefitsList: ["Làm sạch da đầu và tóc nhẹ nhàng", "Hỗ trợ mái tóc mềm mượt, dễ chải hơn", "Giúp tóc trông bồng bềnh và khỏe khoắn", "Hương thơm dễ chịu cho trải nghiệm gội đầu thư giãn"],
            mainBenefit: "Làm sạch da đầu, hỗ trợ tóc mềm mượt",
            concern: "Tóc bết, xỉn màu hoặc thiếu độ bồng bềnh",
            ingredients: "Công thức làm sạch tóc kết hợp thành phần dưỡng tóc. Vui lòng kiểm tra bao bì chính thức để biết bảng thành phần và lưu ý dành riêng cho từng sản phẩm.",
            usageSteps: ["Làm ướt tóc và da đầu", "Lấy lượng dầu gội vừa đủ", "Massage nhẹ da đầu để tạo bọt", "Xả sạch kỹ với nước", "Kết hợp dầu xả hoặc dưỡng tóc nếu cần"],
            audienceLabel: "Loại tóc phù hợp"
        },
        "duong-toc": {
            description: "Sản phẩm dưỡng tóc hỗ trợ chăm sóc sợi tóc sau khi làm sạch, giúp tóc mềm mại hơn, dễ vào nếp và giảm cảm giác khô xơ.",
            benefitsList: ["Hỗ trợ làm mềm và dưỡng ẩm cho sợi tóc", "Giúp tóc dễ chải, dễ vào nếp", "Cải thiện cảm giác tóc khô xơ", "Dùng linh hoạt sau gội hoặc trước khi tạo kiểu"],
            mainBenefit: "Dưỡng mềm, hỗ trợ tóc suôn mượt",
            concern: "Tóc khô xơ, rối hoặc khó vào nếp",
            ingredients: "Công thức dưỡng tóc với các thành phần làm mềm và hỗ trợ bảo vệ sợi tóc. Vui lòng xem bao bì để lựa chọn lượng dùng phù hợp.",
            usageSteps: ["Lau tóc đến khi còn ẩm", "Lấy lượng sản phẩm vừa đủ", "Thoa từ thân đến ngọn tóc", "Tránh bôi quá nhiều lên da đầu nếu không được hướng dẫn", "Sấy hoặc tạo kiểu theo nhu cầu"],
            audienceLabel: "Loại tóc phù hợp"
        },
        "sua-tam": {
            description: "Sữa tắm làm sạch cơ thể dịu nhẹ, mang lại cảm giác da mềm mại, sạch thoáng và lưu lại hương thơm dễ chịu sau mỗi lần sử dụng.",
            benefitsList: ["Làm sạch da cơ thể nhẹ nhàng", "Giúp da có cảm giác mềm mại sau khi tắm", "Hương thơm dễ chịu cho trải nghiệm thư giãn", "Phù hợp dùng hằng ngày"],
            mainBenefit: "Làm sạch cơ thể và mang lại cảm giác mềm mại",
            concern: "Da cơ thể khô ráp hoặc cần làm sạch dịu nhẹ",
            ingredients: "Công thức làm sạch cơ thể kết hợp thành phần chăm sóc da. Vui lòng xem bao bì sản phẩm để biết bảng thành phần đầy đủ.",
            usageSteps: ["Làm ướt cơ thể", "Lấy lượng sữa tắm vừa đủ", "Tạo bọt với tay hoặc bông tắm", "Massage nhẹ toàn thân", "Tắm sạch lại với nước"],
            audienceLabel: "Làn da phù hợp"
        },
        "duong-the": {
            description: "Sữa dưỡng thể giúp bổ sung độ ẩm cho da cơ thể, hỗ trợ da mềm mịn hơn và duy trì cảm giác dễ chịu sau khi tắm.",
            benefitsList: ["Bổ sung độ ẩm cho da cơ thể", "Hỗ trợ làm mềm vùng da khô ráp", "Kết cấu dễ thoa, thấm dần vào da", "Dùng tốt sau khi tắm hoặc bất cứ khi nào da khô"],
            mainBenefit: "Cấp ẩm và làm mềm da cơ thể",
            concern: "Da cơ thể khô, sần hoặc thiếu mềm mại",
            ingredients: "Công thức dưỡng thể với thành phần làm mềm và giữ ẩm. Vui lòng xem bao bì thực tế để biết bảng thành phần đầy đủ.",
            usageSteps: ["Lau khô da sau khi tắm", "Lấy lượng dưỡng thể vừa đủ", "Thoa đều lên vùng da cơ thể", "Massage cho sản phẩm thấm dần", "Dùng hằng ngày, nhất là vùng da khô"],
            audienceLabel: "Làn da phù hợp"
        },
        "tay-long": {
            description: "Sản phẩm tẩy lông hỗ trợ loại bỏ lông không mong muốn trên da cơ thể, giúp bề mặt da sạch mịn hơn khi thực hiện đúng hướng dẫn.",
            benefitsList: ["Hỗ trợ loại bỏ lông trên da cơ thể", "Mang lại cảm giác bề mặt da mịn hơn", "Tiện lợi cho nhu cầu chăm sóc cá nhân", "Cần thử trước trên vùng da nhỏ"],
            mainBenefit: "Hỗ trợ tẩy lông và làm mịn bề mặt da",
            concern: "Lông cơ thể không mong muốn",
            ingredients: "Sản phẩm tẩy lông cần được dùng đúng thời gian khuyến nghị. Vui lòng đọc kỹ hướng dẫn và cảnh báo trên bao bì trước khi sử dụng.",
            usageSteps: ["Làm sạch và lau khô vùng da", "Thử trước trên vùng da nhỏ", "Thoa một lớp sản phẩm vừa đủ", "Chờ đúng thời gian ghi trên bao bì", "Làm sạch nhẹ nhàng và dưỡng ẩm sau đó"],
            audienceLabel: "Vùng da phù hợp"
        },
        "son-moi": {
            description: "Son môi giúp hoàn thiện diện mạo với màu sắc tươi tắn, đồng thời mang lại cảm giác môi mềm mại và tự tin trong mọi khoảnh khắc.",
            benefitsList: ["Tạo điểm nhấn màu sắc cho gương mặt", "Chất son dễ tán và tiện lợi khi dặm lại", "Góp phần hoàn thiện lớp trang điểm", "Nhiều sắc độ phù hợp phong cách hằng ngày"],
            mainBenefit: "Tô điểm đôi môi với màu sắc tươi tắn",
            concern: "Đôi môi nhợt nhạt hoặc lớp trang điểm thiếu điểm nhấn",
            ingredients: "Công thức son với sắc tố màu và thành phần tạo cảm giác mềm môi. Vui lòng xem bao bì để biết màu sắc và thành phần chi tiết.",
            usageSteps: ["Làm sạch và dưỡng ẩm môi", "Viền môi theo dáng mong muốn", "Thoa son từ lòng môi ra ngoài", "Tán đều để màu hài hòa", "Dặm lại khi cần"],
            audienceLabel: "Phong cách phù hợp"
        },
        "trang-diem": {
            description: "Sản phẩm trang điểm giúp làm đều diện mạo và tạo điểm nhấn theo phong cách riêng, cho lớp makeup tự nhiên hoặc nổi bật tùy nhu cầu.",
            benefitsList: ["Hỗ trợ hoàn thiện lớp nền hoặc điểm nhấn trang điểm", "Kết cấu dễ tán, dễ điều chỉnh độ che phủ", "Phù hợp dùng hằng ngày hoặc khi cần makeup chỉn chu", "Có thể kết hợp cùng các bước trang điểm khác"],
            mainBenefit: "Hoàn thiện lớp trang điểm tự nhiên, chỉn chu",
            concern: "Làn da chưa đều màu hoặc gương mặt cần điểm nhấn",
            ingredients: "Công thức trang điểm với sắc tố và thành phần tạo kết cấu. Vui lòng xem bao bì để biết thông tin màu sắc, chỉ số và thành phần của từng sản phẩm.",
            usageSteps: ["Chuẩn bị da với bước dưỡng phù hợp", "Lấy lượng sản phẩm vừa đủ", "Tán đều bằng dụng cụ hoặc đầu ngón tay", "Xây dựng thêm lớp mỏng nếu cần", "Cố định lớp trang điểm theo nhu cầu"],
            audienceLabel: "Gợi ý sử dụng"
        },
        "nuoc-hoa": {
            description: "Nước hoa mang đến dấu ấn hương thơm riêng, giúp hoàn thiện phong cách và lưu lại cảm giác tự tin, cuốn hút trong ngày dài.",
            benefitsList: ["Tạo dấu ấn hương thơm cá nhân", "Phù hợp cho nhiều thời điểm trong ngày", "Hỗ trợ hoàn thiện phong cách và cảm xúc", "Thiết kế tiện lợi để sử dụng hoặc mang theo"],
            mainBenefit: "Lưu hương và hoàn thiện phong cách cá nhân",
            concern: "Nhu cầu tạo dấu ấn hương thơm riêng",
            ingredients: "Nước hoa gồm các tầng hương đặc trưng. Vui lòng xem bao bì để biết nốt hương, nồng độ và thông tin lưu ý của từng sản phẩm.",
            usageSteps: ["Xịt lên vùng da sạch, khô", "Ưu tiên cổ tay, sau tai hoặc cổ", "Giữ chai cách da một khoảng vừa phải", "Không chà xát ngay sau khi xịt", "Bảo quản nơi khô ráo, tránh ánh nắng"],
            audienceLabel: "Phong cách phù hợp"
        },
        "dung-cu-lam-dep": {
            description: "Dụng cụ làm đẹp hỗ trợ các bước chăm sóc và trang điểm trở nên tiện lợi, chính xác hơn trong chu trình làm đẹp hằng ngày.",
            benefitsList: ["Hỗ trợ thao tác chăm sóc hoặc trang điểm thuận tiện", "Thiết kế dễ cầm, dễ sử dụng", "Giúp các bước làm đẹp chính xác hơn", "Cần vệ sinh sạch sẽ sau khi dùng"],
            mainBenefit: "Hỗ trợ thao tác làm đẹp tiện lợi và chính xác",
            concern: "Nhu cầu chăm sóc và trang điểm hằng ngày",
            ingredients: "Sản phẩm là dụng cụ làm đẹp; vui lòng xem chất liệu, cách vệ sinh và hướng dẫn sử dụng trên bao bì của từng sản phẩm.",
            usageSteps: ["Vệ sinh dụng cụ trước khi dùng", "Sử dụng đúng chức năng của sản phẩm", "Thao tác nhẹ nhàng trên da hoặc tóc", "Làm sạch sau khi sử dụng", "Bảo quản nơi khô ráo, sạch sẽ"],
            audienceLabel: "Phù hợp với"
        }
    };

    function getCategorySlug(product) {
        var categories = window.StoreData && Array.isArray(window.StoreData.categories) ? window.StoreData.categories : [];
        var category = categories.find(function (item) {
            return item.value === product.category || item.label === product.category || item.label === product.subcategory;
        });
        return category ? category.slug : "";
    }

    function getProductDetailProfile(product) {
        return productDetailProfiles[getCategorySlug(product)] || {
            description: product.description || "Sản phẩm được tuyển chọn cho chu trình chăm sóc và làm đẹp hằng ngày.",
            benefitsList: ["Thông tin rõ ràng từ thương hiệu", "Dễ kết hợp trong chu trình hằng ngày", "Sản phẩm được tuyển chọn", "Kết cấu hoặc thiết kế dễ sử dụng"],
            mainBenefit: product.benefits || product.benefit || "Chăm sóc hằng ngày",
            concern: product.benefit || product.category || "Nhu cầu làm đẹp hằng ngày",
            ingredients: product.ingredients || "Vui lòng kiểm tra thông tin thành phần trên bao bì chính thức.",
            usageSteps: [product.usage || "Dùng theo hướng dẫn trên bao bì", "Lấy lượng vừa đủ", "Thoa hoặc sử dụng nhẹ nhàng", "Điều chỉnh theo nhu cầu", "Bảo quản đúng cách"],
            audienceLabel: "Phù hợp với"
        };
    }

    function getDefaultVariants(product) {
        if (product.subcategory === "Son môi") {
            return {
                label: "Màu sắc",
                items: [{ label: "Hồng nude", available: true }, { label: "Đỏ đất", available: true }, { label: "Cam cháy", available: false }]
            };
        }

        if (product.category === "Nước hoa") {
            return {
                label: "Dung tích",
                items: [{ label: "30ml", available: true }, { label: "50ml", available: true }, { label: "100ml", available: false }]
            };
        }

        var sizeMatch = String(product.name || "").match(/(\d+(?:[.,]\d+)?)\s*(ml|g|kg)\b/i);
        var baseSize = sizeMatch ? Number(String(sizeMatch[1]).replace(",", ".")) : 150;
        var sizeUnit = sizeMatch ? sizeMatch[2].toLowerCase() : "ml";
        var largerSize = baseSize < 10
            ? Math.round(baseSize * 1.5 * 10) / 10
            : Math.round((baseSize * 1.5) / 10) * 10;

        return {
            label: sizeUnit === "g" || sizeUnit === "kg" ? "Trọng lượng" : "Dung tích",
            items: [
                { label: baseSize + sizeUnit, available: true },
                { label: largerSize + sizeUnit, available: true }
            ]
        };
    }

    function createDetailProduct(product) {
        var defaultVariants = getDefaultVariants(product);
        var gallery = [product.image || PLACEHOLDER_IMAGE];
        var detailProfile = getProductDetailProfile(product);

        return Object.assign({}, product, {
            shortDescription: detailProfile.description || product.description || product.summary || product.cardDescription,
            description: detailProfile.description || product.description,
            basePrice: Number(product.price) || 0,
            baseOldPrice: Number(product.oldPrice) || 0,
            selectedVariantIndex: 0,
            selectedVariantLabel: defaultVariants.items[0] ? defaultVariants.items[0].label : "",
            priceAdjustment: 0,
            benefitsList: detailProfile.benefitsList,
            highlights: detailProfile.benefitsList || product.highlights || getDefaultHighlights(product),
            benefits: detailProfile.mainBenefit,
            benefit: detailProfile.concern,
            ingredients: detailProfile.ingredients,
            usageSteps: detailProfile.usageSteps,
            audienceLabel: detailProfile.audienceLabel,
            audienceText: product.skinType || "Theo nhu cầu sử dụng",
            variantLabel: product.variantLabel || defaultVariants.label,
            variants: product.variants || defaultVariants.items,
            gallery: gallery,
            detailImage: "empty-slot"
        });
    }
    function setText(id, value) {
        var element = document.getElementById(id);
        if (element) {
            element.textContent = value;
        }
    }

    function createStars(rating) {
        var fullStars = Math.max(0, Math.min(5, Math.round(Number(rating) || 0)));
        return "★★★★★".slice(0, fullStars) + "☆☆☆☆☆".slice(0, 5 - fullStars);
    }

    function handleImageError(image) {
        if (!image || image.dataset.fallbackApplied === "true") {
            return;
        }
        image.dataset.fallbackApplied = "true";
        image.src = PLACEHOLDER_IMAGE;
    }

    function bindImageFallback(image) {
        if (!image) {
            return;
        }
        image.addEventListener("error", function () {
            handleImageError(image);
        }, { once: true });
    }

    function updateMainImage(index) {
        var mainImage = document.getElementById("detailMainImage");
        var thumbnailButtons = document.querySelectorAll(".detail-thumbnail");

        if (!mainImage || !currentGallery.length) {
            return;
        }

        galleryIndex = (index + currentGallery.length) % currentGallery.length;
        mainImage.textContent = "Khung ảnh " + currentProduct.name + " số " + (galleryIndex + 1);

        var productImage = document.createElement("img");
        productImage.className = "h-full w-full object-cover";
        productImage.src = currentGallery[galleryIndex];
        productImage.alt = currentProduct.name;
        bindImageFallback(productImage);
        mainImage.innerHTML = "";
        mainImage.appendChild(productImage);
        mainImage.setAttribute("aria-label", "Ảnh " + currentProduct.name);

        thumbnailButtons.forEach(function (button, buttonIndex) {
            var isActive = buttonIndex === galleryIndex;
            button.classList.toggle("border-lunavia-500", isActive);
            button.classList.toggle("border-lunavia-border", !isActive);
            button.setAttribute("aria-current", isActive ? "true" : "false");
        });
    }

    function renderGallery(product) {
        var thumbnailList = document.getElementById("thumbnailList");
        var mainImage = document.getElementById("detailMainImage");
        currentGallery = product.gallery;
        galleryIndex = 0;

        if (thumbnailList) {
            thumbnailList.innerHTML = currentGallery.map(function (image, index) {
            var activeBorder = index === 0 ? "border-lunavia-500" : "border-lunavia-border";
            return '<!-- PRODUCT THUMBNAIL: thêm ảnh thu nhỏ ' + (index + 1) + ' tại đây --><button class="detail-thumbnail aspect-square overflow-hidden rounded-xl border-2 ' + activeBorder + ' bg-lunavia-50 p-2 transition hover:border-lunavia-500 focus:outline-none focus:ring-2 focus:ring-lunavia-500" type="button" data-image-slot="detail-thumbnail-' + (index + 1) + '" data-gallery-index="' + index + '" aria-label="Xem khung ảnh sản phẩm ' + (index + 1) + '" aria-current="' + (index === 0 ? "true" : "false") + '"></button>';
        }).join("");

            thumbnailList.addEventListener("click", function (event) {
                var button = event.target.closest(".detail-thumbnail");
                if (button) {
                    updateMainImage(Number(button.dataset.galleryIndex));
                }
            });
        }

        updateMainImage(0);

        document.getElementById("galleryPrevious").addEventListener("click", function () {
            updateMainImage(galleryIndex - 1);
        });
        document.getElementById("galleryNext").addEventListener("click", function () {
            updateMainImage(galleryIndex + 1);
        });
    }

    function renderHighlights(product) {
        var highlightIcons = [
            '<path d="m12 3 1.6 5.4L19 10l-5.4 1.6L12 17l-1.6-5.4L5 10l5.4-1.6L12 3Z"></path><path d="m18 15 .7 2.3L21 18l-2.3.7L18 21l-.7-2.3L15 18l2.3-.7L18 15Z"></path>',
            '<path d="M12 3s-6 6-6 11a6 6 0 0 0 12 0c0-5-6-11-6-11Z"></path><path d="M9.5 15.5c.6.7 1.5 1 2.5 1"></path>',
            '<path d="M20 4c-7.5.2-12 3.2-12 9.2 0 3.1 2 5.3 5 5.3 5.8 0 6.7-8.3 7-14.5Z"></path><path d="M4 20c3.5-4.4 6.7-6.8 11-8.6"></path>',
            '<path d="M12 21c4-2.5 7-6 7-11V5l-7-2-7 2v5c0 5 3 8.5 7 11Z"></path><path d="m9 12 2 2 4-5"></path>'
        ];
        document.getElementById("detailHighlights").innerHTML = product.highlights.slice(0, 4).map(function (highlight, index) {
            return '<div class="text-center"><span class="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-lunavia-50 text-lunavia-500"><svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">' + highlightIcons[index] + '</svg></span><p class="mt-2 text-[11px] font-medium leading-4">' + highlight + '</p></div>';
        }).join("");
    }

    function updateVariantPrice(product, variantIndex) {
        var variant = product.variants[variantIndex] || product.variants[0];
        var adjustment = variantIndex > 0 ? 50000 : 0;
        product.selectedVariantIndex = variantIndex;
        product.selectedVariantLabel = variant ? variant.label : "";
        product.priceAdjustment = adjustment;
        product.price = product.basePrice + adjustment;
        product.oldPrice = product.baseOldPrice + adjustment;
        setText("detailPrice", formatCurrency(product.price));
        setText("detailOldPrice", formatCurrency(product.oldPrice));
    }

    function renderVariants(product) {
        var variantsRoot = document.getElementById("detailVariants");
        setText("variantLegend", product.variantLabel);
        variantsRoot.innerHTML = product.variants.map(function (variant, index) {
            var activeClasses = index === 0 && variant.available ? "border-lunavia-500 bg-lunavia-50 text-lunavia-500" : "border-lunavia-border bg-white text-lunavia-ink hover:border-lunavia-500 hover:text-lunavia-500";
            var disabledClasses = variant.available ? "" : " cursor-not-allowed opacity-40 line-through";
            return '<button class="variant-button min-w-[78px] rounded-lg border px-4 py-2.5 text-xs font-medium transition ' + activeClasses + disabledClasses + '" type="button" data-variant-index="' + index + '" aria-pressed="' + (index === 0 && variant.available ? "true" : "false") + '" ' + (variant.available ? "" : "disabled aria-disabled=\"true\"") + '>' + variant.label + '</button>';
        }).join("");

        variantsRoot.addEventListener("click", function (event) {
            var selectedButton = event.target.closest(".variant-button");
            if (!selectedButton || selectedButton.disabled) {
                return;
            }
            variantsRoot.querySelectorAll(".variant-button").forEach(function (button) {
                var isSelected = button === selectedButton;
                button.setAttribute("aria-pressed", String(isSelected));
                button.classList.toggle("border-lunavia-500", isSelected);
                button.classList.toggle("bg-lunavia-50", isSelected);
                button.classList.toggle("text-lunavia-500", isSelected);
                button.classList.toggle("border-lunavia-border", !isSelected);
                button.classList.toggle("bg-white", !isSelected);
                button.classList.toggle("text-lunavia-ink", !isSelected);
            });
            updateVariantPrice(product, Number(selectedButton.dataset.variantIndex) || 0);
        });
        updateVariantPrice(product, 0);
    }

    function initializeQuantity() {
        var quantityInput = document.getElementById("detailQuantity");
        var decreaseButton = document.getElementById("quantityDecrease");
        var increaseButton = document.getElementById("quantityIncrease");

        function normalizeQuantity(value) {
            return Math.min(Math.max(1, Number(currentProduct.stock) || 1), Math.max(1, Number.parseInt(value, 10) || 1));
        }

        function updateQuantity(value) {
            quantityInput.value = String(normalizeQuantity(value));
            decreaseButton.disabled = Number(quantityInput.value) <= 1;
            increaseButton.disabled = Number(quantityInput.value) >= Math.max(1, Number(currentProduct.stock) || 1);
        }

        decreaseButton.addEventListener("click", function () {
            updateQuantity(Number(quantityInput.value) - 1);
        });
        increaseButton.addEventListener("click", function () {
            updateQuantity(Number(quantityInput.value) + 1);
        });
        quantityInput.addEventListener("change", function () {
            updateQuantity(quantityInput.value);
        });
        updateQuantity(1);
    }

    function renderTabContent(product) {
        setText("descriptionCategoryLabel", product.category || "Thông tin sản phẩm");
        setText("descriptionHeading", product.name);
        setText("descriptionHighlightTitle", "Thông tin nổi bật");
        setText("descriptionText", product.description);
        document.getElementById("descriptionBenefits").innerHTML = product.benefitsList.map(function (benefit) {
            return '<li class="flex items-center gap-3 rounded-xl border border-[#F2DFE5] bg-[#FFFBFC] px-3.5 py-3 shadow-[0_4px_16px_rgba(210,111,140,0.05)]"><span class="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-lunavia-500 text-xs text-white">✓</span><span>' + benefit + '</span></li>';
        }).join("");

        var detailImage = document.getElementById("detailDescriptionImage");
        detailImage.setAttribute("aria-label", "Khung ảnh mô tả " + product.name);
        detailImage.innerHTML = [
            '<img class="absolute inset-0 h-full w-full object-cover" src="images/product-detail-universal-beauty.png" alt="Nền hoa trắng hồng nhẹ nhàng" loading="lazy">',
            '<div class="absolute inset-0 bg-gradient-to-r from-white/25 via-transparent to-white/10"></div>',
            '<div class="absolute inset-y-0 left-0 w-3/5" data-description-product-frame></div>',
            '<span class="absolute left-4 top-4 rounded-full border border-white/80 bg-white/70 px-3 py-1 text-[10px] font-semibold tracking-wide text-[#B94C68] shadow-sm">3CÊM BEAUTY</span>'
        ].join("");
        var productFrame = detailImage.querySelector("[data-description-product-frame]");
        var productImage = document.createElement("img");
        productImage.className = "h-full w-full object-contain p-5 drop-shadow-[0_16px_18px_rgba(107,50,67,0.25)] mix-blend-multiply";
        productImage.src = product.image || PLACEHOLDER_IMAGE;
        productImage.alt = product.name;
        productImage.loading = "lazy";
        bindImageFallback(productImage);
        productFrame.appendChild(productImage);

        document.getElementById("benefitCards").innerHTML = [
            { title: "Công dụng chính", text: product.benefits },
            { title: product.audienceLabel || "Phù hợp với", text: product.audienceText || "Theo nhu cầu sử dụng" },
            { title: "Vấn đề hỗ trợ", text: product.benefit || product.category }
        ].map(function (item) {
            return '<article class="rounded-2xl border border-lunavia-border p-5"><span class="flex h-9 w-9 items-center justify-center rounded-full bg-lunavia-50 text-lunavia-500">✓</span><h3 class="mt-4 text-sm font-semibold">' + item.title + '</h3><p class="mt-2 text-xs leading-6 text-lunavia-muted">' + item.text + '</p></article>';
        }).join("");

        setText("ingredientsText", product.ingredients);
        document.getElementById("usageSteps").innerHTML = product.usageSteps.map(function (step, index) {
            return '<li class="rounded-2xl border border-lunavia-border p-5"><span class="flex h-8 w-8 items-center justify-center rounded-full bg-lunavia-500 text-xs font-semibold text-white">' + (index + 1) + '</span><p class="mt-4 text-xs leading-6 text-lunavia-muted">' + step + '</p></li>';
        }).join("");

        setText("averageRating", Number(product.rating).toFixed(1));
        setText("reviewSummary", product.reviewCount + " đánh giá đã xác thực");
        setText("tabReviewCount", "(" + product.reviewCount + ")");
    }

    function activateTab(tabButton) {
        var targetName = tabButton.dataset.tab;
        document.querySelectorAll(".product-tab").forEach(function (button) {
            var isActive = button === tabButton;
            button.setAttribute("aria-selected", String(isActive));
            button.setAttribute("tabindex", isActive ? "0" : "-1");
            button.classList.toggle("border-lunavia-500", isActive);
            button.classList.toggle("text-lunavia-500", isActive);
            button.classList.toggle("font-semibold", isActive);
            button.classList.toggle("bg-[#FFF9FB]", isActive);
            button.classList.toggle("border-transparent", !isActive);
            button.classList.toggle("text-lunavia-muted", !isActive);
            button.classList.toggle("font-medium", !isActive);
            button.classList.toggle("bg-white", !isActive);
        });
        document.querySelectorAll(".product-tab-panel").forEach(function (panel) {
            panel.classList.toggle("hidden", panel.id !== "panel-" + targetName);
        });
    }

    function initializeTabs() {
        var tabsRoot = document.getElementById("productTabs");
        var tabButtons = Array.from(tabsRoot.querySelectorAll(".product-tab"));

        tabsRoot.addEventListener("click", function (event) {
            var button = event.target.closest(".product-tab");
            if (button) {
                activateTab(button);
            }
        });

        tabsRoot.addEventListener("keydown", function (event) {
            var currentIndex = tabButtons.indexOf(document.activeElement);
            if (currentIndex === -1 || ["ArrowLeft", "ArrowRight", "Home", "End"].indexOf(event.key) === -1) {
                return;
            }
            event.preventDefault();
            var nextIndex = currentIndex;
            if (event.key === "ArrowRight") { nextIndex = (currentIndex + 1) % tabButtons.length; }
            if (event.key === "ArrowLeft") { nextIndex = (currentIndex - 1 + tabButtons.length) % tabButtons.length; }
            if (event.key === "Home") { nextIndex = 0; }
            if (event.key === "End") { nextIndex = tabButtons.length - 1; }
            tabButtons[nextIndex].focus();
            activateTab(tabButtons[nextIndex]);
        });
    }

    function getRelatedProducts(product) {
        var products = window.StoreData && Array.isArray(window.StoreData.products) ? window.StoreData.products : [];
        return products.filter(function (item) {
            return item.id !== product.id && item.category === product.category;
        }).slice(0, 5);
    }

    function renderRelatedProducts(product) {
        var relatedRoot = document.getElementById("relatedProducts");
        var relatedProducts = getRelatedProducts(product);
        relatedRoot.innerHTML = relatedProducts.map(function (item) {
            return typeof window.createProductCard === "function" ? window.createProductCard(item) : "";
        }).join("");

        if (typeof window.bindProductImageFallbacks === "function") {
            window.bindProductImageFallbacks();
        }

        relatedRoot.addEventListener("click", function (event) {
            var actionButton = event.target.closest(".catalog-add-to-cart, .catalog-buy-now");
            if (!actionButton) {
                return;
            }
            event.preventDefault();
            var relatedProduct = relatedProducts.find(function (item) {
                return Number(item.id) === Number(actionButton.dataset.productId);
            });
            if (!relatedProduct || !window.ThreeCemBeauty || !window.ThreeCemBeauty.addTemporaryCartItem) {
                return;
            }
            window.ThreeCemBeauty.addTemporaryCartItem(relatedProduct);
            if (actionButton.classList.contains("catalog-buy-now")) {
                window.location.href = window.ThreeCemCommon && window.ThreeCemCommon.getCartUrl
                    ? window.ThreeCemCommon.getCartUrl(window.ThreeCemBeauty.temporaryCartItems)
                    : "cart.html";
                return;
            }
            showToast("Đã thêm " + relatedProduct.name + " vào giỏ hàng.");
        });

        document.getElementById("relatedPrevious").addEventListener("click", function () {
            relatedRoot.scrollBy({ left: -relatedRoot.clientWidth * 0.8, behavior: "smooth" });
        });
        document.getElementById("relatedNext").addEventListener("click", function () {
            relatedRoot.scrollBy({ left: relatedRoot.clientWidth * 0.8, behavior: "smooth" });
        });
    }

    function initializePurchaseActions(product) {
        var addToCartButton = document.getElementById("detailAddToCart");
        addToCartButton.dataset.name = product.name;
        var quantityInput = document.getElementById("detailQuantity");

        function cartUrl() {
            var cart = window.ThreeCemBeauty && Array.isArray(window.ThreeCemBeauty.temporaryCartItems)
                ? window.ThreeCemBeauty.temporaryCartItems
                : [];
            if (window.ThreeCemCommon && window.ThreeCemCommon.getCartUrl) {
                return window.ThreeCemCommon.getCartUrl(cart);
            }
            return "cart.html";
        }

        function addProductToTemporaryCart(quantity) {
            var cart = window.ThreeCemBeauty && Array.isArray(window.ThreeCemBeauty.temporaryCartItems)
                ? window.ThreeCemBeauty.temporaryCartItems
                : [];
            var existing = cart.find(function (item) {
                return Number(item.id) === Number(product.id) && Number(item.priceAdjustment || 0) === Number(product.priceAdjustment || 0);
            });
            if (existing) {
                existing.quantity += quantity;
            } else {
                cart.push({ id: product.id, name: product.name, price: product.price, image: product.image || "", quantity: quantity, variant: product.selectedVariantLabel, priceAdjustment: product.priceAdjustment });
            }
            if (window.ThreeCemBeauty) {
                window.ThreeCemBeauty.temporaryCartItems = cart;
                if (window.ThreeCemBeauty.setCartCount) {
                    window.ThreeCemBeauty.setCartCount(cart.reduce(function (total, item) { return total + item.quantity; }, 0));
                }
            }
            if (window.ThreeCemCommon && window.ThreeCemCommon.syncCartState) {
                window.ThreeCemCommon.syncCartState(cart);
            }
        }

        addToCartButton.addEventListener("click", function () {
            var quantity = Math.max(1, Math.min(Number(product.stock) || 1, Number(quantityInput.value) || 1));
            addProductToTemporaryCart(quantity);
            showToast("Đã thêm " + product.name + " vào giỏ hàng.");
        });

        document.getElementById("buyNowButton").addEventListener("click", function () {
            var quantity = Math.max(1, Math.min(Number(product.stock) || 1, Number(quantityInput.value) || 1));
            addProductToTemporaryCart(quantity);
            window.location.href = cartUrl();
            return;
            showToast("Đã chọn mua ngay " + product.name + ".");
        });
        var writeReviewButton = document.getElementById("writeReviewButton");
        if (writeReviewButton) {
            writeReviewButton.addEventListener("click", function () {
                showToast("Vui lòng liên hệ 3CÊM để gửi đánh giá.");
            });
        }
    }

    function renderProduct(product) {
        currentProduct = createDetailProduct(product);
        document.title = currentProduct.name + " | 3CÊM Beauty";
        setText("breadcrumbCategory", currentProduct.category);
        setText("breadcrumbProduct", currentProduct.name);
        setText("detailCategory", currentProduct.subcategory || currentProduct.category);
        setText("detailName", currentProduct.name);
        setText("detailBrand", currentProduct.brand);
        setText("detailRatingStars", createStars(currentProduct.rating));
        setText("detailRatingText", "(" + currentProduct.reviewCount + " đánh giá)");
        setText("detailSold", "Đã bán " + Number(currentProduct.sold || 0).toLocaleString("vi-VN"));
        setText("detailPrice", formatCurrency(currentProduct.price));
        setText("detailOldPrice", formatCurrency(currentProduct.oldPrice));
        setText("detailDiscountText", "Tiết kiệm " + currentProduct.discount + "%");
        setText("discountBadge", "-" + currentProduct.discount + "%");
        setText("detailStock", "Còn " + Number(currentProduct.stock || 0) + " sản phẩm");
        setText("detailSummary", currentProduct.shortDescription);

        renderGallery(currentProduct);
        renderHighlights(currentProduct);
        renderVariants(currentProduct);
        initializeQuantity();
        renderTabContent(currentProduct);
        initializeTabs();
        renderRelatedProducts(currentProduct);
        initializePurchaseActions(currentProduct);
    }

    function showNotFound() {
        document.title = "Không tìm thấy sản phẩm | 3CÊM";
        document.getElementById("productContent").classList.add("hidden");
        document.getElementById("productNotFound").classList.remove("hidden");
        setText("breadcrumbCategory", "Sản phẩm");
        setText("breadcrumbProduct", "Không tìm thấy");
    }

    function initializeProductDetail() {
        var searchParams = new URLSearchParams(window.location.search);
        var backButton = document.getElementById("detailBackButton");
        var returnTo = searchParams.get("returnTo");
        if (backButton) {
            backButton.addEventListener("click", function () {
                if (/^products\.html\?focus=\d+$/.test(returnTo || "")) {
                    window.location.href = returnTo;
                    return;
                }
                window.history.back();
            });
        }
        var hasId = searchParams.has("id");
        var productId = hasId ? Number(searchParams.get("id")) : 1;
        var product = Number.isInteger(productId) ? getProductById(productId) : null;

        if (!product) {
            showNotFound();
            return;
        }

        renderProduct(product);
    }

    document.addEventListener("DOMContentLoaded", initializeProductDetail);
})();
