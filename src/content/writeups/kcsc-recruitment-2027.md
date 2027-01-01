---
title: KCSC Recruitment 2027
description: Tổng quan sáu bài Web Security và các bài học về kiểm tra trạng thái, phân quyền và xử lý dữ liệu.
category: Web Security
challengeCount: 6
order: 1
---

KCSC Recruitment 2027 gồm sáu thử thách web ở ba mức độ. Bản biên tập này ghi lại câu hỏi bảo mật của từng bài và những điểm có thể áp dụng khi kiểm thử hoặc rà soát ứng dụng web.

## click2flag

**Easy · Trạng thái ứng dụng**

Bài mở đầu đặt câu hỏi về nơi ứng dụng xác nhận tiến độ của người chơi. Khi một điều kiện nghiệp vụ phụ thuộc vào lịch sử thao tác, phía máy chủ cần sở hữu và xác thực trạng thái đó trước khi cấp quyền hoặc trả kết quả.

## PorschePayday

**Easy · Tìm kiếm và logic nghiệp vụ**

Bài này chuyển sự chú ý từ từng request sang tính hợp lệ của cả quy trình. Những thuộc tính liên quan đến thanh toán và trạng thái giao dịch cần được kiểm tra cùng nhau để giữ các bất biến nghiệp vụ xuyên suốt các bước. Khi dữ liệu tìm kiếm được gửi vào cơ sở dữ liệu, truy vấn tham số hóa giúp giữ phần dữ liệu tách khỏi câu lệnh.

## pika2

**Medium · Phiên và phân quyền**

Ứng dụng trong thử thách có giao diện đổi kích thước ảnh. Bài tập đặt phiên đăng nhập, dữ liệu đầu vào và quyết định phân quyền trong cùng một ngữ cảnh. Khi rà soát, cần phân biệt việc xác định danh tính với quyền thao tác trên từng đối tượng và kiểm tra chúng ở phía máy chủ.

![Phần giới thiệu giao diện Trainer Lab trong thử thách pika2](../../assets/writeups/pika2-trainer-lab.png)

## Đan Các

**Medium · Xử lý tệp**

Đầu vào dạng tệp đi qua nhiều lớp xử lý và có vòng đời riêng. Bài học là áp dụng ràng buộc về loại và kích thước tệp, cô lập nơi lưu trữ và duy trì cùng một chính sách truy cập khi tệp được đọc, lưu hoặc dọn dẹp.

## Ghost Admin

**Medium · Kiểm soát truy cập**

Bài này tập trung vào ranh giới giữa người dùng thông thường và thao tác quản trị. Mọi thao tác nhạy cảm cần kiểm tra quyền tại điểm thực thi, kể cả khi một số chức năng đã bị ẩn trên giao diện.

## screening

**Hard · Xử lý tham số**

Điểm cần chú ý là cách ứng dụng phân biệt nguồn dữ liệu và ưu tiên các giá trị khi xử lý request. Khai báo rõ nguồn của từng trường, kiểm tra kiểu dữ liệu và dùng một giá trị chuẩn hóa nhất quán giúp các bước kiểm tra và xử lý có cùng cách hiểu.

## Bài học chung

- Xác minh điều kiện nghiệp vụ và quyền truy cập tại nơi thực thi.
- Chuẩn hóa dữ liệu ở ranh giới ứng dụng và dùng nhất quán trong quá trình xử lý.
- Kiểm thử cả quy trình, nhất là khi có nhiều bước, nhiều nguồn dữ liệu hoặc nhiều quyền khác nhau.
