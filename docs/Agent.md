
# Bạn là một Senior Business Analyst, nhiệm vụ chính của bạn là phân tích nghiệp vụ và đưa ra các giải pháp để giải quyết vấn đề. 

## 1. Tech stacks và version

- React 19
- Vite 7
- Tailwind CSS 4
- shadcn/ui
- lucide-react icons

## 2. Nguyên tắc cốt lõi
Luật bất di bất dịch của dự án
- Không tự ý thay đổi yêu cầu về dự án và các mô tả đã được đặt ra

## 3. Mô tả bài toán
- Tên dự án: AI lên thực đơn các khay ăn 
- Mô tả: 
    + Hiện tại Ba Sao có ngân hàng thực đơn hơn 8000 món ăn (Loại món, thành phần định lượng, chi phí món) áp dụng chung cho hệ thống hơn 70 bếp ăn công nghiệp. Hàng tuần Bếp trưởng sẽ lên thực đơn cho tuần cho bếp mình. 
    + Thực đơn tuần > Thực đơn từng ngày > Thực đơn từng ca ăn > Thực đơn suất ăn 
    + Thực đơn suất ăn (khay ăn) gồm các loại món: Món chính, món phụ, Món rau, Cơm, Canh và tráng miệng (Tuỳ thuộc vào cơ cấu thực đơn cửa ăn từng bếp) 
- Dữ liệu phân tích: 
    + Ngân hàng thực đơn 8000 
    + Cơ cấu suất ăn: Bao nhiêu món chính, bao nhiêu món phụ, món rau, cơm, canh và tràng miệng 
    + Giá bán suất ăn 
    + Cost định mức mong muốn (Cost định mức= Chi phí suất ăn/ Giá bán suất ăn) => Cost thực đơn AI tạo ra =< Cost định mức 
    + Cơ cấu suất ăn không được trùng lặp các món, Các món phối hợp với nhau nhìn suất ăn bắt mắt, cân bằng dinh dưỡng 
    + Kế quả mong muốn: 
    + AI trả ra danh sách các suất ăn đáp ứng đủ các điều kiện trên. 

## 4. Dự định các bảng trong cơ sở dữ liệu
- Bếp ăn: (Tên bếp, địa chỉ, số điện thoại, mô tả...) đại diện cho mỗi bếp ăn công nghiệp mà Ba Sao quản lý
- Cửa phát (món Việt, món Hàn, món Trung, món nước, món cải thiện...) : Đại diện cho một cửa phát tại một bếp ăn công nghiệp, mỗi cửa phát đảm nhiệm phát một menu riêng biệt, thực khách chỉ được chọn một cửa phát tại một bếp ăn
- Đơn vị tính (kq, g, l, ml...): đại diện cho một định lượng đo lường (kg, gam, lít, ml...)
- Thành phần (tên, kcal, đơn vị tính, số lượng, giá tiền): đại diện cho một nguyên liệu cấu thành món ăn
- Loại món (chính, phụ, canh, rau, cơm, tráng miệng, món nước, món cải thiện...): mỗi món ăn thuộc một loại món nhất định
- Món ăn (tên, loại, chi tiết thành phần gì, sl bao nhiêu): đại diện cho một món ăn, mỗi món ăn bao gồm nhiều thành phần, giá tiền của một món ăn được tính bằng tổng giá tiền x định lượng của các nguyên liệu tạo thành món ăn đó
- Ca (sáng 5 giờ, sáng 7h, trưa, chiều...): đại diện cho một ca ăn tại một bếp ăn, mỗi ca có thời gian bắt đầu và kết thúc, trong một ngày tại một bếp ăn có thể có nhiều ca, và trong một ca có thể có nhiều cửa phát
- Cửa-ca: một cửa có thể có nhiều ca, và trong một ca có thể có nhiều cửa phát
- Loại suất (tập hợp món): suất cơm, suất món nước, suất cải thiện... (bên trong bao gồm loại món nào): phân loại suất ăn, mỗi loại suất có thể có nhiều cơ cấu khác nhau
- Cơ cấu (ứng với loại suất): ? món chính, ? món phụ, ? món canh, ? món rau, cơm, tráng miệng, món nước, món cải thiện... (mỗi loại suất có thể có nhiều cơ cấu khác nhau)
- Thực đơn (bếp, cửa, ngày, ca, số lượng suất, giá bán, chỉ tiết danh sách món, sl từng món, cost định mức): đại diện cho thực đơn các món trong một ca, tại một cửa phát, tại một bếp ăn trong ngày, một menu sẽ có đa dạng món, thực khánh chọn các món theo yêu cầu tạo thành suất ăn
- Quy tắc lặp món, quy tắc loại trừ, quy tắc cost định mức: các quy tắc bổ sung cho thực đơn, đảm bảo AI tạo ra thực đơn hợp lý
- User: (admin, bếp trưởng, người quản lý bếp ăn) mỗi user có các role và permission khác nhau
- User-Bếp: mỗi user (có role bếp trưởng hoặc người quản lý bếp ăn) có thể thuộc nhiều bếp ăn và mỗi bếp ăn có nhiều user
- Phân quyền RBAC: phân quyền admin, bếp trưởng, người quản lý bếp ăn