(function () {
    "use strict";

    var posts = [
        {
            id: "skin-daily-routine",
            category: "skin",
            label: "Chăm sóc da",
            image: "images/blog-daily-routine-mockup.png",
            alt: "Quy trình chăm sóc da mỗi ngày",
            title: "Các bước chăm sóc da đúng cách mỗi ngày",
            excerpt: "Quy trình các bước đơn giản giúp làn da sạch khỏe, căng mịn và rạng rỡ mỗi ngày.",
            date: "20/05/2024",
            readTime: "8 phút đọc",
            intro: "Một chu trình hiệu quả không cần quá nhiều sản phẩm. Điều quan trọng là thứ tự hợp lý, công thức phù hợp và sự đều đặn.",
            sections: [
                { heading: "Buổi sáng: làm sạch và bảo vệ", text: "Bắt đầu với sữa rửa mặt dịu nhẹ, sau đó dùng toner cấp ẩm nếu da cần. Tiếp tục với serum chống oxy hóa hoặc cấp ẩm, kem dưỡng mỏng nhẹ và luôn kết thúc bằng kem chống nắng phổ rộng.", tips: ["Dùng nước ấm vừa phải, không chà xát da.", "Thoa kem chống nắng lượng khoảng hai ngón tay cho mặt và cổ."] },
                { heading: "Buổi tối: làm sạch kỹ và phục hồi", text: "Tẩy trang trước khi rửa mặt để loại bỏ kem chống nắng và bụi bẩn. Sau bước làm sạch, dùng hoạt chất phù hợp vào những tối da ổn định, rồi khóa ẩm bằng kem dưỡng.", tips: ["Chỉ thêm một hoạt chất mới trong một thời điểm.", "Để da nghỉ nếu xuất hiện châm chích kéo dài hoặc bong tróc."] }
            ],
            note: "Duy trì tối thiểu 4-6 tuần trước khi đánh giá hiệu quả của một routine mới."
        },
        {
            id: "skin-sunscreen",
            category: "skin",
            label: "Chăm sóc da",
            image: "images/blog-sunscreen-mockup.png",
            alt: "Kem chống nắng cho làn da",
            title: "Cách chọn kem chống nắng phù hợp với làn da",
            excerpt: "Bí quyết chọn kem chống nắng theo từng loại da, chỉ số SPF/PA và cách sử dụng đúng.",
            date: "18/05/2024",
            readTime: "6 phút đọc",
            intro: "Kem chống nắng tốt là sản phẩm bạn sẵn sàng dùng đủ lượng mỗi ngày. Hãy ưu tiên cảm giác dễ chịu trên da thay vì chỉ nhìn vào chỉ số cao.",
            sections: [
                { heading: "Đọc nhanh chỉ số trên bao bì", text: "SPF 30-50 phù hợp cho sinh hoạt hằng ngày; PA+++ hoặc PA++++ hỗ trợ bảo vệ trước UVA. Nếu ở ngoài trời lâu, hãy chọn sản phẩm có ghi khả năng chống nước.", tips: ["Không dùng kem chống nắng thay cho kem dưỡng khi da đang thiếu ẩm.", "Mũ, kính và khẩu trang vẫn cần thiết khi nắng gắt."] },
                { heading: "Chọn theo tình trạng da", text: "Da dầu thường hợp kết cấu gel, sữa hoặc fluid. Da khô hợp kem có thành phần giữ ẩm. Da nhạy cảm nên thử trước ở vùng quai hàm và chọn công thức không hương liệu nếu dễ kích ứng.", tips: ["Thoa lại sau khoảng 2-3 giờ khi hoạt động ngoài trời.", "Tẩy trang vào cuối ngày dù bạn không trang điểm."] }
            ],
            note: "Nếu da có bệnh lý hoặc đang điều trị, hãy hỏi bác sĩ da liễu trước khi thay đổi sản phẩm."
        },
        {
            id: "skin-sensitive-repair",
            category: "skin",
            label: "Chăm sóc da",
            image: "images/blog-sensitive-skin-mockup.png",
            alt: "Routine phục hồi da nhạy cảm",
            title: "Routine phục hồi da khô và nhạy cảm",
            excerpt: "Gợi ý routine phục hồi đơn giản cho làn da khô, nhạy cảm, giúp da khỏe mạnh từ bên trong.",
            date: "15/05/2024",
            readTime: "7 phút đọc",
            intro: "Khi da khô rát hoặc dễ đỏ, mục tiêu đầu tiên không phải là làm sáng hay trị mụn nhanh, mà là giảm kích ứng và củng cố hàng rào bảo vệ da.",
            sections: [
                { heading: "Rút gọn routine trong 1-2 tuần", text: "Giữ lại sữa rửa mặt dịu nhẹ, kem dưỡng phục hồi và kem chống nắng. Tạm ngưng tẩy da chết, retinoid hoặc vitamin C nồng độ cao cho đến khi da dễ chịu hơn.", tips: ["Ưu tiên công thức có glycerin, ceramide, panthenol hoặc squalane.", "Lau mặt bằng khăn mềm, chỉ thấm nước thay vì chà."] },
                { heading: "Tăng ẩm đúng cách", text: "Thoa kem dưỡng khi da còn hơi ẩm để giảm thất thoát nước. Buổi tối có thể tăng một lớp kem ở vùng má và khóe mũi, nơi da thường bong tróc.", tips: ["Không thử cùng lúc nhiều sản phẩm phục hồi.", "Theo dõi tình trạng rát, ngứa hoặc mẩn đỏ trong 48 giờ đầu."] }
            ],
            note: "Da sưng, nóng, ngứa nhiều hoặc nổi mụn nước cần được thăm khám thay vì tự thử thêm mỹ phẩm."
        },
        {
            id: "hair-soft-smooth",
            category: "hair",
            label: "Chăm sóc tóc",
            image: "images/blog-haircare-mockup.png",
            alt: "Chăm sóc tóc mềm mượt",
            title: "Bí quyết giữ mái tóc mềm mượt",
            excerpt: "Những thói quen chăm sóc tóc đúng cách giúp tóc suôn mượt, óng ả và chắc khỏe.",
            date: "12/05/2024",
            readTime: "6 phút đọc",
            intro: "Tóc mềm mượt đến từ việc làm sạch da đầu vừa đủ và bảo vệ phần thân tóc khỏi ma sát, nhiệt độ cao và thiếu ẩm.",
            sections: [
                { heading: "Gội đúng trọng tâm", text: "Tập trung dầu gội ở da đầu, massage nhẹ bằng đầu ngón tay. Phần bọt chảy xuống đã đủ làm sạch thân tóc mà không làm tóc khô xơ.", tips: ["Gội bằng nước ấm nhẹ, sau đó xả nhanh bằng nước mát.", "Không cào mạnh da đầu bằng móng tay."] },
                { heading: "Dưỡng phần thân và ngọn tóc", text: "Dùng dầu xả từ giữa thân đến ngọn, chờ vài phút rồi xả sạch. Lau tóc bằng khăn mềm và dùng sản phẩm bảo vệ nhiệt trước khi sấy hoặc tạo kiểu.", tips: ["Chải tóc từ ngọn lên để gỡ rối nhẹ nhàng.", "Không buộc tóc quá chặt khi tóc còn ướt."] }
            ],
            note: "Rụng tóc kéo dài, da đầu ngứa nhiều hoặc có mảng vảy cần được tư vấn chuyên môn."
        },
        {
            id: "hair-dry-repair",
            category: "hair",
            label: "Chăm sóc tóc",
            image: "images/home-category-hair-mockup.png",
            alt: "Phục hồi tóc khô xơ",
            title: "Cách phục hồi tóc khô xơ tại nhà",
            excerpt: "Chăm sóc mái tóc hư tổn với các bước nuôi dưỡng nhẹ nhàng và dễ thực hiện.",
            date: "09/05/2024",
            readTime: "5 phút đọc",
            intro: "Tóc khô xơ thường cần kết hợp giảm tác nhân gây hại với dưỡng ẩm đều đặn, thay vì liên tục đổi sản phẩm có công dụng mạnh.",
            sections: [
                { heading: "Giảm nhiệt và ma sát", text: "Hạn chế uốn, duỗi hoặc tẩy nhuộm liên tiếp. Khi sấy, giữ máy cách tóc một khoảng và di chuyển liên tục để nhiệt không tập trung ở một điểm.", tips: ["Dùng vỏ gối mềm để giảm rối tóc khi ngủ.", "Cắt tỉa phần chẻ ngọn định kỳ."] },
                { heading: "Bổ sung ẩm theo lịch", text: "Dùng mặt nạ tóc 1-2 lần mỗi tuần, ưu tiên vùng tóc khô nhất. Sau khi tóc khô khoảng 70%, thoa một lượng nhỏ dầu hoặc kem dưỡng ngọn tóc.", tips: ["Bắt đầu với lượng sản phẩm ít để tránh bết tóc.", "Không ủ tóc quá lâu nếu hướng dẫn sản phẩm không yêu cầu."] }
            ],
            note: "Kiên trì chăm sóc giúp cải thiện cảm giác của tóc; phần tóc hư tổn nặng vẫn cần được cắt tỉa dần."
        },
        {
            id: "hair-serum",
            category: "hair",
            label: "Chăm sóc tóc",
            image: "images/collections-combination-mockup.png",
            alt: "Serum dưỡng tóc",
            title: "Dùng serum dưỡng tóc sao cho đúng?",
            excerpt: "Lượng dùng, thời điểm thoa và cách kết hợp serum để tóc mềm mượt mà không bết dính.",
            date: "06/05/2024",
            readTime: "4 phút đọc",
            intro: "Serum hỗ trợ làm mượt bề mặt tóc và giảm xơ rối. Bí quyết là dùng đúng lượng và chỉ thoa ở phần tóc cần dưỡng.",
            sections: [
                { heading: "Chọn thời điểm thoa", text: "Thoa serum khi tóc còn ẩm khoảng 70% hoặc khi tóc khô cần làm gọn nhanh. Làm ấm sản phẩm trong lòng bàn tay trước khi vuốt để lớp dưỡng tán đều hơn.", tips: ["Tóc mảnh chỉ cần nửa đến một lần nhấn.", "Không thoa sát chân tóc nếu da đầu dễ bết."] },
                { heading: "Kết hợp với tạo kiểu", text: "Serum có thể dùng trước khi sấy nếu sản phẩm có công dụng bảo vệ nhiệt; nếu không, hãy dùng sản phẩm chuyên dụng trước và serum ở bước hoàn thiện.", tips: ["Vuốt từ ngọn rồi mới đưa phần dư lên thân tóc.", "Ngừng tăng lượng khi tóc đã bóng, tránh cảm giác nặng sợi tóc."] }
            ],
            note: "Serum không thay thế dầu xả hoặc mặt nạ tóc; mỗi sản phẩm có vai trò riêng trong chu trình dưỡng tóc."
        },
        {
            id: "body-daily-routine",
            category: "body",
            label: "Chăm sóc cơ thể",
            image: "images/home-category-body-mockup.png",
            alt: "Chăm sóc cơ thể mỗi ngày",
            title: "Routine chăm sóc cơ thể mềm mịn mỗi ngày",
            excerpt: "Các bước cơ bản giúp da cơ thể luôn ẩm mượt, thơm nhẹ và dễ chịu.",
            date: "04/05/2024",
            readTime: "6 phút đọc",
            intro: "Da cơ thể cũng cần được làm sạch dịu nhẹ, cấp ẩm và chống nắng cho những vùng thường xuyên lộ ra ngoài.",
            sections: [
                { heading: "Sau khi tắm là thời điểm vàng", text: "Thoa kem dưỡng trong vài phút sau khi lau người để giữ lại độ ẩm. Vùng khuỷu tay, đầu gối và cẳng chân thường cần lượng kem nhiều hơn.", tips: ["Tắm nhanh với nước ấm vừa phải.", "Chọn sữa tắm có mùi hương nhẹ nếu da dễ khô."] },
                { heading: "Đừng quên vùng da hở", text: "Cổ, cánh tay, mu bàn tay và chân cần kem chống nắng khi hoạt động ban ngày. Sự đều đặn giúp màu da nhìn đồng đều hơn.", tips: ["Mang găng tay hoặc áo chống nắng khi di chuyển ngoài trời.", "Dưỡng tay sau mỗi lần rửa tay nhiều lần trong ngày."] }
            ],
            note: "Nếu da cơ thể liên tục ngứa, nứt nẻ hoặc nổi mẩn, hãy ưu tiên sản phẩm không hương liệu và xin tư vấn phù hợp."
        },
        {
            id: "body-exfoliation",
            category: "body",
            label: "Chăm sóc cơ thể",
            image: "images/home-promotion-products-mockup.png",
            alt: "Tẩy tế bào chết cơ thể",
            title: "Tẩy tế bào chết body đúng cách",
            excerpt: "Làm sạch lớp da sần mà vẫn giữ được sự mềm mại với tần suất phù hợp.",
            date: "02/05/2024",
            readTime: "5 phút đọc",
            intro: "Tẩy tế bào chết giúp bề mặt da mịn hơn, nhưng dùng quá thường xuyên có thể khiến da khô và nhạy cảm hơn.",
            sections: [
                { heading: "Chọn tần suất vừa đủ", text: "Với phần lớn làn da cơ thể, 1–2 lần mỗi tuần là đủ. Da đang khô rát, mới cạo hoặc có vết trầy xước nên được nghỉ hoàn toàn.", tips: ["Dùng lực massage nhẹ, không kỳ cọ mạnh.", "Ưu tiên hạt scrub mịn hoặc sản phẩm hóa học có hướng dẫn rõ ràng."] },
                { heading: "Khóa ẩm sau khi làm sạch", text: "Sau tẩy da chết, thoa kem dưỡng khi da còn ẩm để giảm cảm giác căng khô. Ban ngày cần bảo vệ các vùng da hở vì da có thể nhạy cảm hơn với nắng.", tips: ["Không phối nhiều loại tẩy da chết trong cùng buổi.", "Kiểm tra phản ứng ở vùng da nhỏ với sản phẩm mới."] }
            ],
            note: "Da mịn là kết quả của việc chăm sóc đều đặn, không phải cảm giác rít kin kít sau khi làm sạch."
        },
        {
            id: "body-seasonal-moisture",
            category: "body",
            label: "Chăm sóc cơ thể",
            image: "images/collections-dry-mockup.png",
            alt: "Dưỡng ẩm cơ thể",
            title: "Dưỡng ẩm cơ thể theo mùa",
            excerpt: "Cách chọn kết cấu dưỡng thể phù hợp để da luôn mịn màng trong mọi thời tiết.",
            date: "29/04/2024",
            readTime: "4 phút đọc",
            intro: "Nhu cầu dưỡng ẩm của da thay đổi theo thời tiết, điều hòa và mức độ hoạt động. Thay đổi kết cấu sản phẩm giúp routine dễ duy trì hơn.",
            sections: [
                { heading: "Trời nóng: ưu tiên nhẹ và thấm nhanh", text: "Lotion, gel-cream hoặc sữa dưỡng giúp da dễ chịu mà không bết. Thoa lớp mỏng đều và tăng ở vùng đặc biệt khô nếu cần.", tips: ["Chọn hương thơm nhẹ để tránh cảm giác ngột ngạt.", "Bảo quản sản phẩm nơi thoáng mát, tránh nắng trực tiếp."] },
                { heading: "Trời khô: tăng khả năng khóa ẩm", text: "Kem hoặc bơ dưỡng thể phù hợp hơn cho ban đêm và vùng da bong tróc. Có thể thoa hai lớp mỏng thay vì một lớp quá dày.", tips: ["Dùng dầu dưỡng trên nền da còn ẩm để tăng độ mềm mại.", "Đừng bỏ qua gót chân, đầu gối và khuỷu tay."] }
            ],
            note: "Da căng tức sau khi tắm là dấu hiệu routine làm sạch hoặc dưỡng ẩm cần được điều chỉnh."
        },
        {
            id: "makeup-natural",
            category: "makeup",
            label: "Trang điểm",
            image: "images/blog-natural-makeup-mockup.png",
            alt: "Trang điểm tự nhiên",
            title: "5 mẹo trang điểm tự nhiên cho người bận rộn",
            excerpt: "Các bí quyết trang điểm nhanh gọn, tự nhiên nhưng vẫn rạng rỡ, phù hợp cho mọi ngày.",
            date: "08/05/2024",
            readTime: "5 phút đọc",
            intro: "Lớp makeup tự nhiên đẹp nhất khi da được chuẩn bị tốt và bạn chỉ nhấn vào một vài điểm cần thiết trên gương mặt.",
            sections: [
                { heading: "Tạo nền mỏng, che đúng chỗ", text: "Dùng kem chống nắng hoặc base mỏng, sau đó chấm concealer ở quầng thâm, vết đỏ và vùng cần che. Tán kỹ viền để không tạo ranh giới.", tips: ["Chọn tông nền gần màu da cổ.", "Dùng mút ẩm để lớp nền mỏng và đều hơn."] },
                { heading: "Tạo sức sống với ba điểm nhấn", text: "Chải chân mày nhẹ, thêm má hồng và son có sắc độ hài hòa. Nếu còn thời gian, bấm mi và chuốt một lớp mascara mỏng.", tips: ["Ưu tiên má hồng kem để dễ tán nhanh.", "Dặm phấn ở vùng chữ T thay vì phủ dày toàn mặt."] }
            ],
            note: "Tẩy trang kỹ vào cuối ngày giúp da có thời gian phục hồi và giảm nguy cơ bí tắc lỗ chân lông."
        },
        {
            id: "makeup-light-base",
            category: "makeup",
            label: "Trang điểm",
            image: "images/home-hero-makeup-mockup.png",
            alt: "Lớp nền mỏng nhẹ",
            title: "Chọn lớp nền mỏng nhẹ, bền đẹp",
            excerpt: "Gợi ý chọn kem nền và cách tán nền để giữ vẻ tự nhiên, mịn màng suốt ngày dài.",
            date: "01/05/2024",
            readTime: "6 phút đọc",
            intro: "Độ bền của lớp nền phụ thuộc vào sự tương thích giữa skincare, kem chống nắng và nền trang điểm hơn là dùng thật nhiều phấn.",
            sections: [
                { heading: "Chuẩn bị bề mặt da", text: "Dưỡng ẩm vừa đủ và chờ các lớp skincare ổn định trước khi đánh nền. Da dầu có thể dùng primer mỏng ở vùng lỗ chân lông to; da khô ưu tiên base có độ ẩm.", tips: ["Không trộn quá nhiều sản phẩm cùng lúc.", "Dặm khăn giấy thấm dầu trước khi thêm lớp nền mới."] },
                { heading: "Tán theo từng lớp mỏng", text: "Bắt đầu từ trung tâm khuôn mặt, tán ra ngoài và chỉ tăng độ che phủ ở vùng cần thiết. Cách này giữ cho da trông thật hơn và giảm nguy cơ cakey.", tips: ["Chọn công thức nền theo loại da, không chỉ theo xu hướng.", "Khóa lớp nền bằng một lượng phấn rất mỏng."] }
            ],
            note: "Hãy thử màu nền ở vùng xương hàm và kiểm tra dưới ánh sáng tự nhiên trước khi quyết định."
        },
        {
            id: "makeup-longwear",
            category: "makeup",
            label: "Trang điểm",
            image: "images/home-small-collection-mockup.png",
            alt: "Mẹo giữ lớp trang điểm",
            title: "Mẹo giữ lớp makeup bền đẹp",
            excerpt: "Những bước chuẩn bị da và thao tác nhỏ giúp lớp trang điểm lâu trôi, tươi tắn hơn.",
            date: "27/04/2024",
            readTime: "4 phút đọc",
            intro: "Makeup bền không đồng nghĩa với lớp phấn dày. Các lớp mỏng, đúng vị trí sẽ giúp gương mặt thoáng và tự nhiên hơn.",
            sections: [
                { heading: "Cố định từng vùng", text: "Sau kem nền, dặm phấn mỏng ở vùng dễ đổ dầu như trán, mũi và cằm. Má và viền hàm có thể giữ độ căng bóng tự nhiên bằng cách dùng ít phấn hơn.", tips: ["Dùng cọ nhỏ để kiểm soát lượng phấn.", "Không dặm liên tục khi da đang nhiều dầu; hãy thấm dầu trước."] },
                { heading: "Mang theo bộ dặm tối giản", text: "Khăn giấy thấm dầu, son và một ít phấn là đủ cho phần lớn ngày dài. Xịt cố định lớp makeup sau khi hoàn thiện để các lớp hòa vào nhau.", tips: ["Dặm son sau khi ăn thay vì chồng nhiều lớp từ đầu.", "Tránh chạm tay lên mặt để hạn chế trôi nền."] }
            ],
            note: "Da khỏe và đủ ẩm là nền tảng cho bất kỳ lớp makeup bền đẹp nào."
        },
        {
            id: "tips-wellness-drink",
            category: "tips",
            label: "Mẹo làm đẹp",
            image: "images/blog-wellness-drink-mockup.png",
            alt: "Nước uống cho làn da sáng mịn",
            title: "Uống gì để có làn da sáng mịn từ bên trong?",
            excerpt: "Top 7 loại nước giàu vitamin và chất chống oxy hóa, hỗ trợ làn da khỏe khoắn mỗi ngày.",
            date: "10/05/2024",
            readTime: "4 phút đọc",
            intro: "Không có thức uống nào thay thế skincare hoặc điều trị da liễu, nhưng uống đủ nước và ăn uống cân bằng giúp cơ thể vận hành tốt hơn.",
            sections: [
                { heading: "Ưu tiên nước lọc và thực phẩm đa dạng", text: "Nước lọc là lựa chọn đơn giản nhất. Bạn có thể thêm trái cây tươi để dễ uống hơn, đồng thời bổ sung rau xanh, trái cây và chất béo lành mạnh trong bữa ăn.", tips: ["Uống rải đều trong ngày thay vì dồn nhiều nước một lúc.", "Hạn chế đồ uống quá ngọt hoặc nhiều cồn."] },
                { heading: "Chọn thức uống phù hợp cơ thể", text: "Trà không đường, sữa chua uống ít đường hoặc sinh tố không thêm siro có thể là lựa chọn xen kẽ. Quan sát phản ứng của cơ thể, đặc biệt nếu bạn nhạy cảm với caffeine.", tips: ["Không thay bữa chính bằng nước ép.", "Người có bệnh nền nên hỏi chuyên gia trước khi dùng đồ uống bổ sung."] }
            ],
            note: "Làn da sáng khỏe là kết quả của giấc ngủ, dinh dưỡng, chống nắng và chăm sóc đều đặn."
        },
        {
            id: "tips-minimal-routine",
            category: "tips",
            label: "Mẹo làm đẹp",
            image: "images/home-small-gift-mockup.png",
            alt: "Làm đẹp tối giản",
            title: "Làm đẹp tối giản với 3 sản phẩm thiết yếu",
            excerpt: "Gợi ý rút gọn chu trình để vẫn chăm sóc làn da hiệu quả trong những ngày bận rộn.",
            date: "25/04/2024",
            readTime: "5 phút đọc",
            intro: "Một routine ngắn nhưng đều đặn thường hiệu quả hơn chu trình dài mà bạn khó duy trì. Hãy bắt đầu với ba sản phẩm đáp ứng nhu cầu cơ bản.",
            sections: [
                { heading: "Bộ ba nền tảng", text: "Sữa rửa mặt dịu nhẹ, kem dưỡng phù hợp và kem chống nắng ban ngày là ba bước thiết yếu. Đây là nền tảng trước khi cân nhắc serum hay hoạt chất chuyên sâu.", tips: ["Chọn sản phẩm không làm da căng rít sau khi dùng.", "Đặt sản phẩm ở nơi dễ nhìn để tạo thói quen."] },
                { heading: "Thêm sản phẩm khi thật sự cần", text: "Khi routine cơ bản đã ổn định, hãy thêm một sản phẩm có mục tiêu cụ thể như hỗ trợ thâm mụn hoặc cấp ẩm. Theo dõi da trong vài tuần trước khi thêm bước mới.", tips: ["Không mua theo trào lưu nếu chưa xác định nhu cầu.", "Ghi chú phản ứng da để dễ điều chỉnh routine."] }
            ],
            note: "Tối giản không có nghĩa là bỏ qua chống nắng; đó là bước bảo vệ quan trọng nhất trong routine ban ngày."
        },
        {
            id: "tips-night-routine",
            category: "tips",
            label: "Mẹo làm đẹp",
            image: "images/blog-sensitive-skin-mockup.png",
            alt: "Chăm sóc da buổi tối",
            title: "Thói quen buổi tối giúp da nghỉ ngơi",
            excerpt: "Một vài thay đổi nhỏ trước khi ngủ để làn da được thư giãn và phục hồi tốt hơn.",
            date: "22/04/2024",
            readTime: "4 phút đọc",
            intro: "Buổi tối là lúc bạn có thể làm sạch lớp kem chống nắng, giảm các kích thích trong ngày và tạo điều kiện để da nghỉ ngơi.",
            sections: [
                { heading: "Làm sạch sớm thay vì sát giờ ngủ", text: "Tẩy trang và rửa mặt khi về nhà giúp da thoáng hơn, đồng thời bạn có đủ thời gian thoa dưỡng và để các lớp sản phẩm ổn định trước khi nằm xuống.", tips: ["Thay vỏ gối định kỳ, nhất là khi da dễ nổi mụn.", "Giữ tóc gọn để hạn chế dầu tóc chạm vào mặt."] },
                { heading: "Tạo một nhịp nghỉ ngơi", text: "Giảm ánh sáng màn hình, uống nước vừa đủ và ngủ vào giờ tương đối ổn định. Những thói quen này hỗ trợ cảm giác thư giãn cho cả cơ thể lẫn làn da.", tips: ["Không thử hoạt chất mạnh vào tối da đang kích ứng.", "Ưu tiên giấc ngủ hơn việc thêm nhiều bước skincare."] }
            ],
            note: "Nếu đang dùng thuốc điều trị da liễu, hãy tuân thủ hướng dẫn của bác sĩ thay vì tự kết hợp nhiều hoạt chất."
        }
    ];

    function escapeHtml(value) {
        return String(value || "").replace(/[&<>'"]/g, function (character) {
            return { "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" }[character];
        });
    }

    function getPost(postId) {
        return posts.find(function (post) { return post.id === postId; });
    }

    function getPostByTitle(title) {
        return posts.find(function (post) { return post.title === title; });
    }

    function renderCard(post) {
        return [
            '<article class="overflow-hidden rounded-xl border border-[#F1DCE3] bg-white shadow-[0_6px_24px_rgba(130,70,90,.05)]">',
            '  <div class="aspect-[4/3] overflow-hidden bg-[#F8ECEF]"><img class="h-full w-full object-cover transition duration-300 hover:scale-105" src="' + escapeHtml(post.image) + '" alt="' + escapeHtml(post.alt) + '"></div>',
            '  <div class="p-6">',
            '    <p class="text-[10px] font-bold uppercase text-[#E83E78]">' + escapeHtml(post.label) + '</p>',
            '    <h3 class="mt-3 font-serif text-xl">' + escapeHtml(post.title) + '</h3>',
            '    <p class="mt-3 text-xs leading-6 text-neutral-600">' + escapeHtml(post.excerpt) + '</p>',
            '    <div class="mt-5 flex justify-between text-[10px] text-neutral-500"><span>▣ ' + escapeHtml(post.date) + '</span><span>◷ ' + escapeHtml(post.readTime) + '</span></div>',
            '    <a class="mt-5 block text-right text-xs font-semibold text-[#E83E78] transition hover:text-[#C92E63]" href="#blog-reader" data-blog-read="' + escapeHtml(post.id) + '">Đọc tiếp →</a>',
            '  </div>',
            '</article>'
        ].join("");
    }

    function renderArticleContent(post) {
        return [
            '<p class="text-base font-medium leading-7 text-[#4A3A41]">' + escapeHtml(post.intro) + '</p>',
            post.sections.map(function (section) {
                return '<section class="rounded-xl border border-rose-100 bg-[#FFF9FB] p-4 sm:p-5"><h3 class="font-serif text-xl text-[#30272B]">' + escapeHtml(section.heading) + '</h3><p class="mt-2 text-sm leading-7 text-neutral-600">' + escapeHtml(section.text) + '</p><ul class="mt-3 space-y-2 text-sm leading-6 text-neutral-600">' + section.tips.map(function (tip) { return '<li class="flex gap-2"><span class="mt-1 text-[#E83E78]">●</span><span>' + escapeHtml(tip) + '</span></li>'; }).join("") + '</ul></section>';
            }).join(""),
            '<aside class="rounded-xl border-l-4 border-[#E83E78] bg-rose-50 px-4 py-3 text-sm leading-6 text-[#6A4D58]"><strong class="text-[#D93670]">Lưu ý:</strong> ' + escapeHtml(post.note) + '</aside>',
            '<p class="text-xs leading-6 text-neutral-500">Nội dung mang tính tham khảo, không thay thế chẩn đoán hoặc điều trị từ chuyên gia y tế và da liễu.</p>'
        ].join("");
    }

    function setActiveCategory(category) {
        var grid = document.getElementById("blogCategoryGrid");
        if (!grid) {
            return;
        }

        document.querySelectorAll("[data-blog-tab]").forEach(function (tab) {
            var active = tab.dataset.blogTab === category;
            tab.setAttribute("aria-pressed", String(active));
            tab.classList.toggle("border-[#E83E78]", active);
            tab.classList.toggle("bg-[#FFF0F5]", active);
            tab.classList.toggle("text-[#E83E78]", active);
            tab.classList.toggle("border-neutral-200", !active);
            tab.classList.toggle("text-neutral-600", !active);
        });

        grid.innerHTML = posts.filter(function (post) {
            return post.category === category;
        }).map(renderCard).join("");
    }

    function addReader() {
        var reader = document.createElement("div");
        reader.id = "blog-reader";
        reader.className = "fixed inset-0 z-[110] hidden items-center justify-center bg-neutral-950/55 p-4 backdrop-blur-sm";
        reader.setAttribute("role", "dialog");
        reader.setAttribute("aria-modal", "true");
        reader.setAttribute("aria-labelledby", "blogReaderTitle");
        reader.innerHTML = '<button class="absolute inset-0 cursor-default" type="button" data-blog-close aria-label="Đóng bài viết"></button><article class="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white shadow-2xl"><div class="relative h-44 overflow-hidden bg-rose-50 sm:h-56"><img class="h-full w-full object-cover" id="blogReaderImage" alt=""><div class="absolute inset-0 bg-gradient-to-t from-neutral-950/35 to-transparent"></div></div><div class="p-6 sm:p-8"><button class="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-xl text-[#D93670] shadow-sm transition hover:bg-white" type="button" data-blog-close aria-label="Đóng bài viết">×</button><p class="text-[10px] font-bold uppercase tracking-[.18em] text-[#E83E78]" id="blogReaderCategory"></p><h2 class="mt-3 max-w-2xl font-serif text-3xl leading-tight text-[#30272B] sm:text-4xl" id="blogReaderTitle"></h2><p class="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-neutral-500" id="blogReaderMeta"></p><div class="mt-7 space-y-5" id="blogReaderContent"></div></div></article>';
        document.body.appendChild(reader);
        return reader;
    }

    function assignStaticReadLinks() {
        document.querySelectorAll('main article a[href="#blog-reader"]').forEach(function (link) {
            var article = link.closest("article");
            var title = article && article.querySelector("h3");
            var post = title && getPostByTitle(title.textContent.trim());
            if (post) {
                link.dataset.blogRead = post.id;
            }
        });
    }

    function initializeReader() {
        var reader = addReader();
        var lastTrigger = null;

        function closeReader() {
            reader.classList.add("hidden");
            reader.classList.remove("flex");
            document.body.classList.remove("overflow-hidden");
            if (lastTrigger) {
                lastTrigger.focus();
            }
        }

        function openReader(post, trigger) {
            lastTrigger = trigger;
            document.getElementById("blogReaderImage").src = post.image;
            document.getElementById("blogReaderImage").alt = post.alt;
            document.getElementById("blogReaderCategory").textContent = post.label;
            document.getElementById("blogReaderTitle").textContent = post.title;
            document.getElementById("blogReaderMeta").innerHTML = '<span>▣ ' + escapeHtml(post.date) + '</span><span>◷ ' + escapeHtml(post.readTime) + '</span>';
            document.getElementById("blogReaderContent").innerHTML = renderArticleContent(post);
            reader.classList.remove("hidden");
            reader.classList.add("flex");
            document.body.classList.add("overflow-hidden");
            reader.querySelector('[data-blog-close]').focus();
        }

        document.addEventListener("click", function (event) {
            var trigger = event.target.closest("[data-blog-read]");
            if (!trigger) {
                return;
            }
            var post = getPost(trigger.dataset.blogRead);
            if (!post) {
                return;
            }
            event.preventDefault();
            openReader(post, trigger);
        });

        reader.querySelectorAll("[data-blog-close]").forEach(function (button) {
            button.addEventListener("click", closeReader);
        });
        document.addEventListener("keydown", function (event) {
            if (event.key === "Escape" && !reader.classList.contains("hidden")) {
                closeReader();
            }
        });
    }

    assignStaticReadLinks();
    initializeReader();
    document.querySelectorAll("[data-blog-tab]").forEach(function (tab) {
        tab.addEventListener("click", function () {
            setActiveCategory(tab.dataset.blogTab);
        });
    });
    setActiveCategory("skin");
})();
