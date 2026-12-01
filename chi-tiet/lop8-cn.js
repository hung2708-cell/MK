(window.DETAIL_SRC = window.DETAIL_SRC || []).push({
  key: '8|Công nghệ',
  order: 1,
  text: String.raw`
# Chương I. Vẽ kĩ thuật

## Bài 1. Một số tiêu chuẩn trình bày bản vẽ kĩ thuật
### 1. Lý thuyết trọng tâm
- <b>Bản vẽ kĩ thuật</b> là tài liệu kĩ thuật trình bày các thông tin kĩ thuật của sản phẩm dưới dạng hình vẽ và các kí hiệu theo các quy tắc thống nhất (tiêu chuẩn quốc gia <b>TCVN</b> và tiêu chuẩn quốc tế <b>ISO</b>).
- Việc tuân thủ tiêu chuẩn giúp mọi người thiết kế, chế tạo, lắp ráp và sử dụng hiểu thống nhất bản vẽ trên phạm vi cả nước và quốc tế.
! Các tiêu chuẩn trình bày bản vẽ kĩ thuật cơ bản gồm: <b>khổ giấy</b>, <b>tỉ lệ</b>, <b>nét vẽ</b> và <b>ghi kích thước</b>.
- <b>Khổ giấy (TCVN 7285:2003):</b> các khổ giấy chính được lập ra từ khổ giấy $A0$ có diện tích khoảng $1\ \text{m}^2$ bằng cách chia đôi cạnh dài của khổ lớn hơn liền trước.
| Kí hiệu khổ giấy | Kích thước $a \times b$ (mm) | Quan hệ với khổ A0 |
| A0 | $1189 \times 841$ | 1 tờ A0 |
| A1 | $841 \times 594$ | Chia đôi A0 |
| A2 | $594 \times 420$ | Chia đôi A1 |
| A3 | $420 \times 297$ | Chia đôi A2 |
| A4 | $297 \times 210$ | Chia đôi A3 |
- Mỗi bản vẽ đều có <b>khung vẽ</b> (kẻ bằng nét liền đậm) và <b>khung tên</b> đặt ở góc phải phía dưới khung vẽ (ghi tên gọi chi tiết, vật liệu, tỉ lệ, người vẽ, người kiểm tra, ngày tháng…).
! <b>Tỉ lệ (TCVN 7286:2003):</b> là tỉ số giữa kích thước đo được trên hình biểu diễn của vật thể và kích thước thực tương ứng trên vật thể đó.
- Ba loại tỉ lệ thường dùng:
- <b>Tỉ lệ nguyên hình:</b> $1:1$ (hình vẽ bằng kích thước thật).
- <b>Tỉ lệ thu nhỏ:</b> $1:2,\ 1:5,\ 1:10,\ 1:20,\ 1:50,\ 1:100\ldots$ (dùng cho vật thể lớn như máy móc, ngôi nhà).
- <b>Tỉ lệ phóng to:</b> $2:1,\ 5:1,\ 10:1\ldots$ (dùng cho chi tiết rất nhỏ như bánh răng đồng hồ).
- <b>Nét vẽ (TCVN 8-24:2002):</b> có hai chiều rộng nét cơ bản là nét đậm (thường $0{,}5\ \text{mm}$) và nét mảnh (bằng một nửa nét đậm, khoảng $0{,}25\ \text{mm}$).
| Tên nét vẽ | Hình dạng | Ứng dụng chính |
| Nét liền đậm | Đường thẳng liền, dày | Đường bao thấy, cạnh thấy, khung vẽ, khung tên |
| Nét liền mảnh | Đường thẳng liền, mảnh | Đường kích thước, đường gióng, đường gạch gạch mặt cắt |
| Nét đứt mảnh | Các đoạn gạch ngắn đều nhau | Đường bao khuất, cạnh khuất |
| Nét gạch dài chấm mảnh | Gạch dài xen kẽ dấu chấm | Đường tâm, đường trục đối xứng |
- <b>Ghi kích thước (TCVN 7583-1:2006):</b>
- <b>Đường gióng kích thước:</b> vẽ bằng nét liền mảnh, vượt quá đường kích thước khoảng $2\text{–}4\ \text{mm}$.
- <b>Đường kích thước:</b> vẽ bằng nét liền mảnh, song song với phần tử được ghi kích thước, hai đầu có mũi tên chạm đường gióng.
- <b>Chữ số kích thước:</b> ghi kích thước <b>thực</b> của vật thể (không phụ thuộc tỉ lệ bản vẽ), đơn vị là <b>milimét (mm)</b> và <b>không ghi đơn vị mm</b> trên bản vẽ; đặt phía trên đường kích thước nằm ngang và bên trái đường kích thước thẳng đứng.
- <b>Kí hiệu đặc biệt:</b> trước đường kính đường tròn ghi kí hiệu $\varnothing$ (phi); trước bán kính cung tròn ghi kí hiệu $R$.
### 2. Ví dụ minh hoạ
?? Một tờ giấy khổ A0 có thể cắt được bao nhiêu tờ giấy khổ A4? Giải thích cách tính.
=> Cứ mỗi lần chia đôi cạnh dài, ta được 2 tờ khổ nhỏ hơn liền kề:
=> $1\text{ tờ A0} = 2\text{ tờ A1} = 4\text{ tờ A2} = 8\text{ tờ A3} = 16\text{ tờ A4}$.
=> Vậy một tờ giấy khổ A0 cắt được 16 tờ giấy khổ A4.
?? Một chi tiết máy có chiều dài thực là $120\ \text{mm}$. Nếu vẽ chi tiết đó theo tỉ lệ $1:2$ thì chiều dài đoạn thẳng vẽ trên giấy là bao nhiêu? Con số kích thước ghi trên bản vẽ là bao nhiêu?
=> Tỉ lệ $1:2$ là tỉ lệ thu nhỏ 2 lần, nên độ dài vẽ trên giấy là: $120 : 2 = 60\ \text{mm}$.
=> Tuy nhiên, chữ số kích thước trên bản vẽ luôn ghi <b>kích thước thực</b> và không ghi đơn vị mm, nên vẫn ghi là <b>120</b>.
?? Hãy chọn loại nét vẽ phù hợp cho từng đối tượng sau: (a) cạnh nhìn thấy của khối hộp; (b) lỗ tròn khoan xuyên bên trong không nhìn thấy từ ngoài; (c) trục đối xứng của hình trụ; (d) đường gióng kích thước.
=> (a) Cạnh nhìn thấy → dùng <b>nét liền đậm</b>.
=> (b) Cạnh khuất của lỗ bên trong → dùng <b>nét đứt mảnh</b>.
=> (c) Trục đối xứng → dùng <b>nét gạch dài chấm mảnh</b>.
=> (d) Đường gióng kích thước → dùng <b>nét liền mảnh</b>.
?? Khi ghi kích thước một lỗ tròn có đường kính $20\ \text{mm}$ và một góc bo tròn có bán kính $5\ \text{mm}$, em viết chữ số kích thước như thế nào cho đúng tiêu chuẩn TCVN?
=> Lỗ tròn đường kính $20\ \text{mm}$: ghi $\varnothing 20$ (không ghi chữ mm).
=> Cung bo tròn bán kính $5\ \text{mm}$: ghi $R5$ (không ghi chữ mm).
### 3. Lỗi hay gặp
x Ghi thêm chữ "mm" sau chữ số kích thước (ví dụ viết "50 mm" thay vì "50"). Trên bản vẽ kĩ thuật, đơn vị độ dài mặc định là mm nên không ghi kèm.
x Thay đổi chữ số kích thước theo tỉ lệ vẽ (ví dụ vẽ tỉ lệ $1:2$ rồi ghi kích thước giảm đi một nửa). Chữ số kích thước luôn là kích thước thực của vật thể.
x Nhầm tỉ lệ phóng to và thu nhỏ: $2:1$ là phóng to 2 lần (hình vẽ : vật thật), còn $1:2$ là thu nhỏ 2 lần.
### 4. Mẹo nhớ
> Tỉ lệ = <b>Hình vẽ : Vật thật</b>. Số đầu lớn hơn → phóng to; số sau lớn hơn → thu nhỏ.
> Bốn nét vẽ quen thuộc: "Thấy liền đậm – Khuất đứt mảnh – Tâm gạch chấm – Gióng liền mảnh".

## Bài 2. Hình chiếu vuông góc
### 1. Lý thuyết trọng tâm
- <b>Phép chiếu vuông góc:</b> các tia chiếu song song với nhau và vuông góc với mặt phẳng chiếu. Hình nhận được trên mặt phẳng chiếu gọi là <b>hình chiếu vuông góc</b> của vật thể.
- Để diễn tả đầy đủ hình dạng 3 chiều của vật thể trên mặt phẳng bản vẽ 2 chiều, ta dùng <b>3 mặt phẳng chiếu vuông góc</b> với nhau:
| Tên hình chiếu | Mặt phẳng chiếu | Hướng chiếu | Vị trí trên bản vẽ (góc thứ nhất) |
| Hình chiếu đứng | Mặt phẳng chiếu đứng | Từ trước tới | Góc trên bên trái |
| Hình chiếu bằng | Mặt phẳng chiếu bằng | Từ trên xuống | Nằm ngay <b>dưới</b> hình chiếu đứng |
| Hình chiếu cạnh | Mặt phẳng chiếu cạnh | Từ trái sang | Nằm ngay <b>bên phải</b> hình chiếu đứng |
! Quy tắc <b>phương pháp chiếu góc thứ nhất</b> (TCVN): sau khi chiếu, xoay mặt phẳng chiếu bằng xuống dưới $90^\circ$ và mặt phẳng chiếu cạnh sang phải $90^\circ$ để cả 3 hình chiếu cùng nằm trên một mặt phẳng bản vẽ.
- <b>Mối liên hệ kích thước giữa 3 hình chiếu (quy tắc gióng):</b>
- Hình chiếu đứng và hình chiếu bằng có cùng <b>chiều dài</b> (gióng thẳng hàng theo phương đứng).
- Hình chiếu đứng và hình chiếu cạnh có cùng <b>chiều cao</b> (gióng thẳng hàng theo phương ngang).
- Hình chiếu bằng và hình chiếu cạnh có cùng <b>chiều rộng</b>.
- <b>Hình chiếu của các khối hình học cơ bản:</b>
| Khối hình học | Hình chiếu đứng | Hình chiếu bằng | Hình chiếu cạnh |
| Hình hộp chữ nhật | Hình chữ nhật | Hình chữ nhật | Hình chữ nhật |
| Hình lăng trụ đều (đáy tam giác đều) | Hình chữ nhật | Tam giác đều | Hình chữ nhật |
| Hình chóp đều (đáy hình vuông) | Tam giác cân | Hình vuông (có 2 đường chéo) | Tam giác cân |
| Hình trụ (trục thẳng đứng) | Hình chữ nhật | Hình tròn | Hình chữ nhật |
| Hình nón (trục thẳng đứng) | Tam giác cân | Hình tròn (có tâm) | Tam giác cân |
| Hình cầu | Hình tròn | Hình tròn | Hình tròn |
- <b>Quy trình vẽ 3 hình chiếu vuông góc của vật thể đơn giản (4 bước):</b>
- 1. Phân tích vật thể thành các khối cơ bản, xác định kích thước dài ($a$), rộng ($b$), cao ($h$).
- 2. Chọn hướng chiếu (hướng chiếu đứng nên thể hiện rõ nhất hình dạng đặc trưng của vật thể).
- 3. Bố trí cân đối khung 3 hình chiếu trên giấy vẽ bằng nét mảnh, sau đó vẽ từng phần tử theo quy tắc gióng.
- 4. Kiểm tra, tô đậm các cạnh thấy bằng nét liền đậm, vẽ cạnh khuất bằng nét đứt mảnh, đường tâm bằng nét gạch dài chấm mảnh và ghi kích thước đầy đủ.
### 2. Ví dụ minh hoạ
?? Một hình trụ có đường kính đáy $d = 30\ \text{mm}$ và chiều cao $h = 50\ \text{mm}$, đặt thẳng đứng trên mặt phẳng chiếu bằng. Hãy mô tả hình dạng và kích thước 3 hình chiếu vuông góc của nó.
=> Hình chiếu đứng (nhìn từ trước): hình chữ nhật có chiều rộng $30\ \text{mm}$, chiều cao $50\ \text{mm}$ (có trục đối xứng thẳng đứng).
=> Hình chiếu bằng (nhìn từ trên xuống): hình tròn đường kính $\varnothing 30$ (có 2 đường tâm vuông góc cắt nhau tại tâm).
=> Hình chiếu cạnh (nhìn từ trái sang): hình chữ nhật giống hình chiếu đứng, rộng $30\ \text{mm}$, cao $50\ \text{mm}$.
?? Tại sao chỉ nhìn một hình chiếu (ví dụ hình tròn) ta chưa thể khẳng định vật thể là hình cầu?
=> Vì hình tròn có thể là hình chiếu bằng của hình trụ, hình nón, hoặc hình chiếu của hình cầu.
=> Muốn xác định chính xác hình dạng vật thể, cần kết hợp ít nhất 2 hoặc 3 hình chiếu (ví dụ: đứng là tam giác cân, bằng là hình tròn → chắc chắn là hình nón).
?? Một khối hình hộp chữ nhật có kích thước dài $60\ \text{mm}$, rộng $40\ \text{mm}$, cao $30\ \text{mm}$, bị khoét một rãnh chữ nhật xuyên suốt mặt trên. Khi vẽ 3 hình chiếu, kích thước nào thể hiện trên từng hình chiếu?
=> Hình chiếu đứng thể hiện: chiều dài ($60\ \text{mm}$) và chiều cao ($30\ \text{mm}$).
=> Hình chiếu bằng thể hiện: chiều dài ($60\ \text{mm}$) và chiều rộng ($40\ \text{mm}$).
=> Hình chiếu cạnh thể hiện: chiều rộng ($40\ \text{mm}$) và chiều cao ($30\ \text{mm}$).
?? Khi vẽ hình chiếu của một khối chữ L đặt trên mặt phẳng ngang, có cạnh khuất nào không? Nếu nhìn từ trái sang mà phần thành đứng che khuất bậc thấp ở phía sau thì vẽ nét gì?
=> Nếu hướng chiếu nhìn thấy trực tiếp bậc chữ L thì tất cả đều là cạnh thấy (vẽ nét liền đậm).
=> Nếu có cạnh nằm phía sau bị phần trước che khuất (ví dụ bậc thấp nằm sau thành cao khi nhìn từ hướng bị che), cạnh khuất đó phải vẽ bằng <b>nét đứt mảnh</b>.
### 3. Lỗi hay gặp
x Đặt sai vị trí 3 hình chiếu: đặt hình chiếu bằng lên trên hình chiếu đứng, hoặc đặt hình chiếu cạnh sang bên trái hình chiếu đứng.
x Không gióng thẳng hàng giữa các hình chiếu nên chiều dài hình chiếu đứng không khớp hình chiếu bằng, chiều cao không khớp hình chiếu cạnh.
x Quên vẽ nét đứt mảnh cho các cạnh khuất, lỗ khoan khuất bên trong vật thể.
### 4. Mẹo nhớ
> Vị trí 3 hình chiếu: <b>Đứng ở góc trên trái – Bằng ở dưới Đứng – Cạnh ở bên phải Đứng</b>.
> Quy tắc gióng kích thước: "Đứng–Bằng chung <b>dài</b>, Đứng–Cạnh chung <b>cao</b>, Bằng–Cạnh chung <b>rộng</b>".

## Bài 3. Bản vẽ chi tiết
### 1. Lý thuyết trọng tâm
- <b>Bản vẽ chi tiết</b> là bản vẽ thể hiện hình dạng, kích thước và các yêu cầu kĩ thuật của <b>một chi tiết máy</b>, dùng để chế tạo và kiểm tra chi tiết đó.
! Nội dung của bản vẽ chi tiết gồm <b>4 phần</b>: (1) Hình biểu diễn; (2) Kích thước; (3) Yêu cầu kĩ thuật; (4) Khung tên.
- <b>Hình biểu diễn:</b> gồm các hình chiếu vuông góc, hình cắt (biểu diễn rõ phần rỗng bên trong bằng nét gạch gạch nghiêng $45^\circ$ trên phần vật liệu bị cắt qua)… để diễn tả đầy đủ hình dạng bên ngoài và cấu tạo bên trong của chi tiết.
- <b>Kích thước:</b> gồm kích thước chung (bao ngoài: dài, rộng, cao) và kích thước từng phần tử (đường kính lỗ, chiều sâu rãnh, kích thước ren…).
- <b>Yêu cầu kĩ thuật:</b> ghi chỉ dẫn về gia công (làm tù cạnh, độ nhám bề mặt) và xử lí bề mặt (mạ kẽm, tôi cứng, sơn phủ chống gỉ…).
- <b>Khung tên:</b> ghi tên gọi chi tiết, vật liệu chế tạo, tỉ lệ bản vẽ, kí hiệu bản vẽ, tên người vẽ, cơ sở thiết kế.
! <b>Trình tự đọc bản vẽ chi tiết (4 bước):</b>
| Bước | Nội dung cần đọc | Thông tin thu được |
| 1 | Khung tên | Tên gọi chi tiết, vật liệu, tỉ lệ bản vẽ |
| 2 | Hình biểu diễn | Tên gọi các hình chiếu, hình cắt; vị trí hình cắt |
| 3 | Kích thước | Kích thước chung của chi tiết; kích thước các bộ phận |
| 4 | Yêu cầu kĩ thuật | Yêu cầu gia công, xử lí bề mặt (làm tù cạnh, mạ, sơn…) |
### 2. Ví dụ minh hoạ
?? Quan sát bản vẽ chi tiết "Ống lót" (khung tên ghi: Vật liệu Thép, Tỉ lệ 1:1; hình biểu diễn gồm hình chiếu đứng có hình cắt toàn bộ và hình chiếu cạnh; kích thước ngoài $\varnothing 28$, lỗ trong $\varnothing 16$, chiều dài $30$; yêu cầu kĩ thuật: làm tù cạnh, mạ kẽm). Hãy đọc bản vẽ theo đúng trình tự 4 bước.
=> <b>Bước 1 (Khung tên):</b> Tên chi tiết: Ống lót; Vật liệu: Thép; Tỉ lệ: $1:1$.
=> <b>Bước 2 (Hình biểu diễn):</b> Gồm hình cắt ở vị trí hình chiếu đứng (thể hiện rõ lỗ rỗng bên trong) và hình chiếu cạnh (hai đường tròn đồng tâm).
=> <b>Bước 3 (Kích thước):</b> Kích thước chung: đường kính ngoài $\varnothing 28\ \text{mm}$, chiều dài $30\ \text{mm}$; kích thước lỗ trong: đường kính $\varnothing 16\ \text{mm}$.
=> <b>Bước 4 (Yêu cầu kĩ thuật):</b> Làm tù các cạnh sắc và mạ kẽm bề mặt để chống gỉ.
?? Tại sao trên bản vẽ chi tiết có lỗ rỗng bên trong (như ống lót, vòng đệm, gối đỡ), người ta thường dùng <b>hình cắt</b> thay vì chỉ vẽ hình chiếu với nét đứt?
=> Hình cắt giả sử cắt đôi chi tiết bằng mặt phẳng cắt rồi bỏ đi phần phía trước, giúp nhìn trực tiếp cấu tạo bên trong bằng nét liền đậm.
=> Nhờ đó bản vẽ rõ ràng hơn, tránh chồng chéo nhiều nét đứt và thuận tiện cho việc ghi kích thước phần bên trong.
?? Mục "Làm tù cạnh" và "Mạ kẽm" trong phần Yêu cầu kĩ thuật của bản vẽ chi tiết có ý nghĩa thực tế gì?
=> "Làm tù cạnh" (vát mép nhẹ các cạnh sắc) giúp an toàn cho người lắp ráp, tránh đứt tay và tránh mẻ cạnh khi sử dụng.
=> "Mạ kẽm" tạo lớp phủ bảo vệ bề mặt thép khỏi bị oxi hóa, han gỉ trong môi trường ẩm.
### 3. Lỗi hay gặp
x Đọc lộn xộn thứ tự các mục (ví dụ đọc kích thước trước khi xem khung tên nên không biết chi tiết tên gì, làm bằng vật liệu gì).
x Nhầm lẫn giữa <b>kích thước chung</b> (kích thước bao ngoài lớn nhất) và <b>kích thước các bộ phận</b> (lỗ, rãnh, bậc).
x Gạch mặt cắt (đường gạch nghiêng $45^\circ$) lên cả phần lỗ rỗng. Chỉ gạch mặt cắt ở phần <b>vật liệu bị mặt phẳng cắt đi qua</b>, không gạch vào khoảng trống.
### 4. Mẹo nhớ
> Trình tự 4 bước đọc bản vẽ chi tiết: <b>Khung tên → Hình → Kích thước → Yêu cầu</b> ("Khung – Hình – Kích – Yêu").

## Bài 4. Bản vẽ lắp
### 1. Lý thuyết trọng tâm
- <b>Bản vẽ lắp</b> là bản vẽ diễn tả hình dạng, kết cấu của một <b>sản phẩm</b> (gồm nhiều chi tiết lắp ghép với nhau) và vị trí tương quan giữa các chi tiết đó.
- <b>Công dụng:</b> dùng trong thiết kế, lắp ráp, kiểm tra, vận hành và sửa chữa sản phẩm (ví dụ: bản vẽ lắp bộ vòng đai, bản vẽ lắp bộ ròng rọc, bản vẽ lắp kìm…).
! Nội dung của bản vẽ lắp gồm <b>4 phần chính</b>: (1) Hình biểu diễn; (2) Kích thước; (3) Bảng kê; (4) Khung tên.
- Điểm khác biệt nổi bật so với bản vẽ chi tiết: bản vẽ lắp có thêm <b>Bảng kê</b> (đặt ngay phía trên khung tên, liệt kê số thứ tự, tên gọi, số lượng và vật liệu của từng chi tiết trong sản phẩm) và <b>không có</b> phần yêu cầu kĩ thuật gia công từng chi tiết lẻ.
- <b>Kích thước trên bản vẽ lắp</b> gồm: kích thước chung (bao ngoài của cả sản phẩm), kích thước lắp ráp giữa các chi tiết (ví dụ kích thước ren $M10$) và kích thước xác định khoảng cách giữa các chi tiết.
! <b>Trình tự đọc bản vẽ lắp (5 bước theo SGK KNTT):</b>
| Bước | Nội dung cần đọc | Thông tin thu được |
| 1 | Khung tên | Tên gọi sản phẩm, tỉ lệ bản vẽ |
| 2 | Bảng kê | Tên gọi, số lượng và vật liệu của từng chi tiết |
| 3 | Hình biểu diễn | Tên gọi các hình chiếu, hình cắt trên bản vẽ |
| 4 | Kích thước | Kích thước chung, kích thước lắp ráp, kích thước xác định vị trí |
| 5 | Phân tích chi tiết và tổng hợp | Vị trí, mối ghép giữa các chi tiết; trình tự tháo, lắp và công dụng sản phẩm |
### 2. Ví dụ minh hoạ
?? So sánh sự giống và khác nhau cơ bản giữa <b>bản vẽ chi tiết</b> và <b>bản vẽ lắp</b>.
=> <b>Giống nhau:</b> Đều tuân theo tiêu chuẩn TCVN, đều có khung tên, hình biểu diễn và kích thước.
=> <b>Khác nhau:</b>
=> - Bản vẽ chi tiết diễn tả <b>1 chi tiết duy nhất</b>, có mục <b>Yêu cầu kĩ thuật</b>, dùng để chế tạo và kiểm tra chi tiết.
=> - Bản vẽ lắp diễn tả <b>nhiều chi tiết lắp ghép thành sản phẩm</b>, có <b>Bảng kê</b> (và đường gióng đánh số thứ tự chi tiết), dùng để lắp ráp, tháo dỡ và sử dụng sản phẩm.
?? Trên bản vẽ lắp "Bộ vòng đai" gồm các chi tiết: (1) Vòng đai (2 chiếc), (2) Đai ốc (2 chiếc), (3) Vòng đệm (2 chiếc), (4) Bu lông (2 chiếc). Hãy nêu trình tự tháo và trình tự lắp bộ vòng đai này.
=> <b>Trình tự tháo:</b> Tháo đai ốc (2) → tháo vòng đệm (3) → rút bu lông (4) → tách hai nửa vòng đai (1).
=> <b>Trình tự lắp (ngược lại với tháo):</b> Ghép hai nửa vòng đai (1) ôm lấy chi tiết trục → xỏ bu lông (4) qua lỗ → lồng vòng đệm (3) → vặn chặt đai ốc (2).
?? Tại sao trên bản vẽ lắp, các chi tiết liền kề nhau bị cắt qua lại có đường gạch mặt cắt nghiêng theo <b>hai chiều ngược nhau</b> (hoặc khoảng cách gạch khác nhau)?
=> Để người đọc dễ dàng phân biệt ranh giới giữa các chi tiết khác nhau đang tiếp xúc với nhau, tránh nhầm lẫn thành một khối liền duy nhất.
### 3. Lỗi hay gặp
x Bỏ qua bước đọc <b>Bảng kê</b> nên không xác định được số lượng và vị trí các chi tiết được đánh số (1), (2), (3)… trên hình vẽ.
x Nhầm lẫn trình tự tháo và trình tự lắp (tháo luôn bắt đầu từ chi tiết ngoài cùng như đai ốc, nắp chụp; lắp thì làm ngược lại từ trong ra ngoài).
### 4. Mẹo nhớ
> Bản vẽ lắp = Bản vẽ nhiều chi tiết → bắt buộc có <b>Bảng kê</b>.
> 5 bước đọc bản vẽ lắp: <b>Khung tên → Bảng kê → Hình → Kích thước → Phân tích & Tổng hợp</b>.

## Bài 5. Bản vẽ nhà
### 1. Lý thuyết trọng tâm
- <b>Bản vẽ nhà</b> là bản vẽ thể hiện hình dạng, kích thước và cấu tạo của ngôi nhà; được dùng trong thiết kế và thi công xây dựng.
! Các hình biểu diễn chính của bản vẽ nhà gồm <b>3 loại</b>: <b>Mặt bằng</b>, <b>Mặt đứng</b> và <b>Mặt cắt</b>.
| Hình biểu diễn | Khái niệm | Nội dung thể hiện |
| <b>Mặt bằng</b> | Hình cắt bằng của ngôi nhà (mặt phẳng cắt nằm ngang cách sàn khoảng $1{,}5\ \text{m}$) | Vị trí, kích thước tường, vách ngăn, cửa đi, cửa sổ, cầu thang và bố trí các phòng (hình biểu diễn <b>quan trọng nhất</b>) |
| <b>Mặt đứng</b> | Hình chiếu vuông góc các mặt ngoài ngôi nhà (thường là mặt chính) | Hình dáng kiến trúc bên ngoài, mái nhà, ban công, vẻ đẹp thẩm mĩ |
| <b>Mặt cắt</b> | Hình cắt tạo bởi mặt phẳng cắt thẳng đứng song song với mặt phẳng chiếu đứng hoặc cạnh | Cấu tạo các bộ phận theo chiều cao: móng, nền, chiều cao tầng, chiều cao cửa, kết cấu mái |
- <b>Một số kí hiệu quy ước các bộ phận ngôi nhà trên mặt bằng:</b>
- <b>Cửa đi đơn một cánh:</b> vẽ 1 đoạn thẳng biểu thị cánh cửa mở và 1 cung tròn $90^\circ$ biểu thị chiều mở cửa.
- <b>Cửa đi đơn hai cánh:</b> vẽ 2 cánh cửa đối xứng kèm 2 cung tròn $90^\circ$.
- <b>Cửa sổ đơn / kép:</b> vẽ các nét thẳng song song nằm trong độ dày tường (cửa sổ đơn 1 lớp kính, cửa sổ kép 2 lớp).
- <b>Cầu thang trên mặt bằng:</b> vẽ các bậc thang song song và một mũi tên chỉ hướng <b>đi lên</b>.
! <b>Trình tự đọc bản vẽ nhà (4 bước):</b>
- 1. <b>Khung tên:</b> tên ngôi nhà, tỉ lệ bản vẽ (thường tỉ lệ thu nhỏ như $1:100,\ 1:50$).
- 2. <b>Hình biểu diễn:</b> tên gọi các hình biểu diễn (mặt bằng, mặt đứng, mặt cắt).
- 3. <b>Kích thước:</b> kích thước chung (dài, rộng, cao toàn nhà) và kích thước từng bộ phận (diện tích phòng, chiều cao tầng, chiều cao nền…).
- 4. <b>Các bộ phận:</b> số phòng, số cửa đi, số cửa sổ, vị trí cầu thang, vật liệu và các bộ phận khác.
### 2. Ví dụ minh hoạ
?? Quan sát bản vẽ mặt bằng một ngôi nhà cấp 4 có kích thước chung $6300 \times 4800$ (đơn vị mm), tỉ lệ $1:100$. Hỏi chiều dài và chiều rộng thực tế của ngôi nhà tính theo mét là bao nhiêu? Trên giấy vẽ, hai kích thước này dài bao nhiêu xăngtimét?
=> Kích thước thực tế: chiều dài $6300\ \text{mm} = 6{,}3\ \text{m}$; chiều rộng $4800\ \text{mm} = 4{,}8\ \text{m}$.
=> Do tỉ lệ $1:100$, kích thước vẽ trên giấy giảm 100 lần:
=> Chiều dài trên giấy: $6300 : 100 = 63\ \text{mm} = 6{,}3\ \text{cm}$; chiều rộng trên giấy: $4800 : 100 = 48\ \text{mm} = 4{,}8\ \text{cm}$.
?? Tại sao <b>mặt bằng</b> được coi là hình biểu diễn quan trọng nhất của bản vẽ nhà?
=> Vì mặt bằng cho biết đầy đủ cách bố trí công năng sử dụng của ngôi nhà: số lượng phòng, vị trí tường ngăn, diện tích từng phòng, hướng mở cửa đi, vị trí cửa sổ và cầu thang.
?? Nếu muốn biết chiều cao từ nền nhà lên trần nhà và độ cao của đỉnh mái, em cần xem hình biểu diễn nào trên bản vẽ nhà?
=> Em cần xem <b>Mặt cắt</b> (và có thể đối chiếu thêm với <b>Mặt đứng</b>), vì mặt bằng chỉ thể hiện chiều dài và chiều rộng chứ không thể hiện chiều cao.
?? Khi đọc kí hiệu cửa đi trên mặt bằng, làm sao biết cánh cửa mở vào trong phòng hay mở ra ngoài?
=> Dựa vào hướng của <b>cung tròn $90^\circ$</b> quét bởi cánh cửa: cung tròn nằm phía trong phòng thì cửa mở vào trong, nằm phía ngoài thì cửa mở ra ngoài.
### 3. Lỗi hay gặp
x Nhầm lẫn giữa <b>mặt bằng</b> (hình cắt nằm ngang) với <b>hình chiếu bằng</b> (nhìn từ trên mái nhà xuống, sẽ chỉ thấy mái ngói mà không thấy các phòng bên trong).
x Quên đổi đơn vị từ mm sang m khi ước lượng kích thước thực tế ngôi nhà (ví dụ ghi $3600$ nghĩa là $3{,}6\ \text{m}$).
### 4. Mẹo nhớ
> Ba hình bản vẽ nhà: <b>Mặt bằng</b> xem phòng ốc – <b>Mặt đứng</b> xem dáng ngoài – <b>Mặt cắt</b> xem chiều cao.
> Trên mặt bằng, mũi tên ở cầu thang luôn chỉ chiều <b>đi lên</b>.

# Chương II. Cơ khí

## Bài 6. Vật liệu cơ khí
### 1. Lý thuyết trọng tâm
- <b>Vật liệu cơ khí</b> là các loại vật liệu dùng để chế tạo các chi tiết máy, dụng cụ, thiết bị trong ngành cơ khí.
! Phân loại vật liệu cơ khí gồm <b>2 nhóm chính</b>: <b>Vật liệu kim loại</b> (kim loại đen và kim loại màu) và <b>Vật liệu phi kim loại</b> (chất dẻo và cao su).
| Nhóm vật liệu | Loại cụ thể | Thành phần, đặc điểm chính | Ứng dụng phổ biến |
| Kim loại đen | <b>Thép</b> | Hợp kim sắt và carbon ($\text{C} \le 2{,}14\%$); cứng, bền, dẻo | Trục, bánh răng, khung xe, dao cắt, bu lông |
| Kim loại đen | <b>Gang</b> | Hợp kim sắt và carbon ($\text{C} > 2{,}14\%$); cứng, giòn, dễ đúc | Vỏ động cơ, thân máy, bệ máy, nắp cống |
| Kim loại màu | <b>Đồng và hợp kim đồng</b> | Dẫn điện và dẫn nhiệt tốt, chống ăn mòn, dễ gia công | Lõi dây điện, ống dẫn nhiệt, bạc lót, bánh vít |
| Kim loại màu | <b>Nhôm và hợp kim nhôm</b> | Nhẹ, dẫn điện và dẫn nhiệt tốt, chống gỉ tốt | Vỏ máy bay, khung cửa, dây dẫn điện cao áp, nồi chảo |
| Phi kim loại | <b>Chất dẻo nhiệt</b> (PE, PVC, PP…) | Nóng chảy khi đun nóng, tái chế được nhiều lần | Ống nước, vỏ bọc dây điện, chai lọ, đồ gia dụng |
| Phi kim loại | <b>Chất dẻo nhiệt rắn</b> (Bakelit, Epoxy…) | Chịu nhiệt cao, cách điện tốt, không nóng chảy lại khi đun | Ổ cắm điện, tay cầm nồi chảo, vỏ công tắc |
| Phi kim loại | <b>Cao su</b> | Đàn hồi cao, giảm chấn, cách điện, cách âm tốt | Săm lốp xe, dây đai truyền động, gioăng làm kín |
- <b>Bốn tính chất cơ bản của vật liệu cơ khí:</b>
- <b>Tính chất cơ học (cơ tính):</b> biểu thị khả năng chịu lực của vật liệu, quan trọng nhất gồm <b>tính cứng</b> (chống biến dạng cục bộ), <b>tính dẻo</b> (biến dạng khi chịu lực mà không bị phá hủy) và <b>tính bền</b> (chống lại lực phá hủy).
- <b>Tính chất vật lí:</b> nhiệt độ nóng chảy, tính dẫn điện, tính dẫn nhiệt, khối lượng riêng…
- <b>Tính chất hóa học:</b> khả năng chống ăn mòn (chống gỉ, chịu axit, chịu muối).
- <b>Tính chất công nghệ:</b> khả năng gia công của vật liệu như tính đúc, tính hàn, tính rèn, tính cắt gọt.
- <b>Phương pháp nhận biết vật liệu cơ khí đơn giản:</b> quan sát màu sắc mặt gãy/bề mặt, thử độ nặng nhẹ (khối lượng riêng), thử nam châm (kim loại đen bị hút mạnh), gõ lắng nghe âm thanh hoặc đốt thử (với chất dẻo, cao su – cần đảm bảo an toàn, tránh hít khói độc).
### 2. Ví dụ minh hoạ
?? Vì sao người ta dùng <b>gang</b> để đúc thân máy, vỏ động cơ nhưng lại dùng <b>thép</b> để chế tạo trục quay và bánh răng?
=> Gang có tính đúc rất tốt, giá thành thấp, chịu nén tốt và giảm rung động nên thích hợp làm thân máy, bệ máy cố định.
=> Thép vừa cứng, vừa bền, vừa có tính dẻo (không giòn như gang) nên chịu được lực va đập và lực xoắn lớn ở trục và bánh răng.
?? Hãy giải thích vì sao phích cắm và ổ cắm điện thường làm bằng <b>chất dẻo nhiệt rắn</b>, còn vỏ bọc dây dẫn điện lại làm bằng <b>chất dẻo nhiệt</b> (PVC)?
=> Ổ cắm và phích cắm cần chịu nhiệt tốt (không bị chảy mềm khi tiếp xúc điện nóng lên) và cách điện an toàn → dùng chất dẻo nhiệt rắn.
=> Vỏ bọc dây điện cần mềm dẻo để dễ uốn cong khi luồn ống, lắp đặt và dễ gia công đùn bọc → dùng chất dẻo nhiệt (PVC).
?? Có 3 thanh kim loại giống hệt kích thước là thép, đồng và nhôm. Không dùng dụng cụ đo phức tạp, em hãy nêu cách phân biệt nhanh 3 thanh kim loại này.
=> <b>Bước 1 (Dùng nam châm):</b> Thanh bị nam châm hút mạnh là <b>thép</b> (kim loại đen).
=> <b>Bước 2 (Quan sát màu sắc và cầm thử khối lượng):</b> Trong 2 thanh còn lại (không bị nam châm hút), thanh màu đỏ nâu và nặng tay là <b>đồng</b>; thanh màu trắng bạc và nhẹ hơn rõ rệt là <b>nhôm</b>.
?? So sánh tỉ lệ hàm lượng carbon trong thép và gang. Tính chất nào thay đổi rõ rệt khi hàm lượng carbon vượt quá $2{,}14\%$?
=> Thép có hàm lượng $\text{C} \le 2{,}14\%$; gang có hàm lượng $\text{C} > 2{,}14\%$.
=> Khi hàm lượng carbon tăng vượt quá $2{,}14\%$, vật liệu trở nên <b>giòn hơn</b> (khó rèn, khó dập), nhưng lại dễ nóng chảy và có tính đúc tốt hơn.
### 3. Lỗi hay gặp
x Nhầm <b>kim loại đen</b> là kim loại có màu đen. Thực chất kim loại đen là sắt và hợp kim của sắt (gang, thép); còn đồng, nhôm, kẽm, chì… gọi là <b>kim loại màu</b>.
x Nhầm chất dẻo nhiệt rắn với chất dẻo nhiệt: chất dẻo nhiệt rắn khi đun nóng không mềm chảy để tái chế mà bị cháy khét, hóa than.
### 4. Mẹo nhớ
> Mốc phân biệt Thép – Gang: <b>$2{,}14\%$ carbon</b> ("Thép ít C nên dẻo bền – Gang nhiều C nên giòn, dễ đúc").
> 4 nhóm tính chất vật liệu: <b>Cơ – Lí – Hóa – Công nghệ</b>.

## Bài 7. Truyền và biến đổi chuyển động
### 1. Lý thuyết trọng tâm
- <b>Truyền chuyển động</b> là truyền tốc độ và lực từ trục dẫn (bánh dẫn) sang trục bị dẫn (bánh bị dẫn) vì các bộ phận máy thường đặt xa nhau và cần tốc độ quay khác nhau.
! <b>Công thức tỉ số truyền $i$ (SGK Kết nối tri thức):</b>
! Truyền động đai: $i = \dfrac{n_1}{n_2} = \dfrac{D_2}{D_1} \qquad$ Truyền động bánh răng và truyền động xích: $i = \dfrac{n_1}{n_2} = \dfrac{Z_2}{Z_1}$
- Trong đó: $n_1, n_2$ là tốc độ quay của bánh dẫn và bánh bị dẫn (vòng/phút); $D_1, D_2$ là đường kính bánh dẫn và bánh bị dẫn (mm); $Z_1, Z_2$ là số răng của bánh dẫn và bánh bị dẫn.
- <b>Ý nghĩa của tỉ số truyền $i$:</b>
- Nếu $i > 1$ ($n_2 < n_1$): truyền động <b>giảm tốc</b> (bánh bị dẫn quay chậm hơn bánh dẫn).
- Nếu $i < 1$ ($n_2 > n_1$): truyền động <b>tăng tốc</b> (bánh bị dẫn quay nhanh hơn bánh dẫn).
- Nếu $i = 1$ ($n_2 = n_1$): truyền động <b>giữ nguyên tốc độ</b>.
| Bộ truyền động | Cấu tạo chính | Nguyên lí & chiều quay | Ứng dụng thực tế |
| <b>Truyền động đai</b> | Bánh dẫn, bánh bị dẫn, dây đai | Truyền nhờ lực ma sát giữa dây đai và bánh đai; mắc thẳng quay <b>cùng chiều</b>, mắc chéo quay <b>ngược chiều</b> | Máy khâu, máy xay xát, máy khoan bàn, máy nén khí |
| <b>Truyền động bánh răng</b> | Bánh răng dẫn, bánh răng bị dẫn | Truyền nhờ sự ăn khớp giữa các răng; ăn khớp ngoài quay <b>ngược chiều</b>, ăn khớp trong quay <b>cùng chiều</b> | Hộp số ô tô/xe máy, đồng hồ cơ, máy khoan |
| <b>Truyền động xích</b> | Đĩa xích dẫn, đĩa xích bị dẫn, dây xích | Truyền nhờ sự ăn khớp giữa mắt xích và răng đĩa; hai đĩa quay <b>cùng chiều</b> | Xe đạp, xe máy, băng tải công nghiệp |
- <b>Biến đổi chuyển động</b> là biến đổi từ một dạng chuyển động (thường là chuyển động quay) sang dạng chuyển động khác (tịnh tiến, lắc…) để phù hợp với yêu cầu làm việc của máy.
- <b>Cơ cấu tay quay – con trượt:</b> gồm tay quay, thanh truyền, con trượt và giá đỡ. Biến đổi <b>chuyển động quay</b> thành <b>chuyển động tịnh tiến qua lại</b> (và ngược lại). Ứng dụng: động cơ đốt trong (pít-tông – trục khuỷu), máy khâu, máy bơm pít-tông.
- <b>Cơ cấu tay quay – thanh lắc:</b> gồm tay quay, thanh truyền, thanh lắc và giá đỡ. Biến đổi <b>chuyển động quay</b> thành <b>chuyển động lắc qua lại</b> (và ngược lại). Ứng dụng: cần gạt nước ô tô, máy dệt, bàn đạp máy khâu.
### 2. Ví dụ minh hoạ
?? Một bộ truyền động đai có bánh dẫn đường kính $D_1 = 100\ \text{mm}$ quay với tốc độ $n_1 = 600\ \text{vòng/phút}$, bánh bị dẫn có đường kính $D_2 = 250\ \text{mm}$. Tính tỉ số truyền $i$ và tốc độ quay $n_2$ của bánh bị dẫn. Đây là truyền động tăng tốc hay giảm tốc?
=> Tỉ số truyền: $i = \dfrac{D_2}{D_1} = \dfrac{250}{100} = 2{,}5$.
=> Vì $i = \dfrac{n_1}{n_2}$ nên $n_2 = \dfrac{n_1}{i} = \dfrac{600}{2{,}5} = 240\ \text{vòng/phút}$.
=> Do $i = 2{,}5 > 1$ (hay $n_2 < n_1$) nên đây là bộ truyền động <b>giảm tốc</b>.
?? Đĩa xích (bánh dẫn) của một chiếc xe đạp có $Z_1 = 48$ răng, líp (bánh bị dẫn) có $Z_2 = 16$ răng. Khi người đạp quay bàn đạp được $60\ \text{vòng/phút}$, hỏi bánh xe sau quay với tốc độ bao nhiêu vòng/phút?
=> Tỉ số truyền: $i = \dfrac{Z_2}{Z_1} = \dfrac{16}{48} = \dfrac{1}{3}$.
=> Tốc độ quay của líp (cũng là tốc độ quay của bánh xe sau): $n_2 = \dfrac{n_1}{i} = 60 : \dfrac{1}{3} = 180\ \text{vòng/phút}$.
=> Đây là truyền động <b>tăng tốc</b> ($i < 1$): đạp 1 vòng bàn đạp thì bánh xe quay 3 vòng.
?? Một cặp bánh răng ăn khớp ngoài có số răng $Z_1 = 20$ và $Z_2 = 60$. Nếu bánh dẫn quay theo chiều kim đồng hồ với tốc độ $900\ \text{vòng/phút}$ thì bánh bị dẫn quay theo chiều nào và với tốc độ bao nhiêu?
=> Hai bánh răng ăn khớp ngoài quay <b>ngược chiều nhau</b>, nên bánh bị dẫn quay <b>ngược chiều kim đồng hồ</b>.
=> Tỉ số truyền: $i = \dfrac{Z_2}{Z_1} = \dfrac{60}{20} = 3$.
=> Tốc độ bánh bị dẫn: $n_2 = \dfrac{n_1}{i} = \dfrac{900}{3} = 300\ \text{vòng/phút}$.
?? Hãy chỉ ra cơ cấu biến đổi chuyển động được ứng dụng trong (a) cần gạt nước kính chắn gió ô tô và (b) động cơ xe máy (pít-tông chuyển động lên xuống làm quay trục khuỷu).
=> (a) Cần gạt nước ô tô: <b>cơ cấu tay quay – thanh lắc</b> (biến chuyển động quay của mô tơ thành chuyển động lắc qua lại của cần gạt).
=> (b) Động cơ xe máy: <b>cơ cấu tay quay – con trượt</b> (biến chuyển động tịnh tiến lên xuống của pít-tông thành chuyển động quay của trục khuỷu).
### 3. Lỗi hay gặp
x Nhầm lẫn tử số và mẫu số trong công thức tỉ số truyền: viết sai $i = \dfrac{n_1}{n_2} = \dfrac{D_1}{D_2}$. Hãy nhớ: bánh càng <b>lớn</b> (đường kính $D$ hoặc số răng $Z$ lớn) thì quay càng <b>chậm</b>, nên $n$ và $D$ (hoặc $Z$) tỉ lệ nghịch: $\dfrac{n_1}{n_2} = \dfrac{D_2}{D_1} = \dfrac{Z_2}{Z_1}$.
x Nhầm chiều quay: cặp bánh răng ăn khớp ngoài quay <b>ngược chiều</b>, còn truyền động xích và đai mắc thẳng quay <b>cùng chiều</b>.
### 4. Mẹo nhớ
> <b>Bánh lớn quay chậm – Bánh nhỏ quay nhanh</b>: luôn có tích $n_1 \cdot D_1 = n_2 \cdot D_2$ và $n_1 \cdot Z_1 = n_2 \cdot Z_2$.
> Tay quay – <b>con trượt</b> → chuyển động <b>tịnh tiến</b>; Tay quay – <b>thanh lắc</b> → chuyển động <b>lắc</b>.

## Bài 8. Gia công cơ khí bằng tay
### 1. Lý thuyết trọng tâm
- <b>Gia công cơ khí bằng tay</b> là sử dụng các dụng cụ cầm tay (thước, mũi vạch, cưa tay, đục, búa, dũa, ê tô…) để làm thay đổi hình dạng, kích thước của phôi tạo thành chi tiết đạt yêu cầu kĩ thuật.
! Các phương pháp gia công cơ khí bằng tay cơ bản gồm: <b>đo và vạch dấu</b>, <b>cưa kim loại</b>, <b>đục kim loại</b> và <b>dũa kim loại</b>.
- <b>1. Đo và vạch dấu:</b>
- <b>Dụng cụ:</b> thước lá, thước cặp, ke vuông, mũi vạch, chấm dấu, compa vạch dấu.
- <b>Quy trình:</b> (1) Làm sạch bề mặt phôi → (2) Bôi một lớp phấn hoặc sơn mỏng để dễ thấy nét vạch → (3) Đặt thước đúng vị trí và dùng mũi vạch nghiêng khoảng $15^\circ\text{–}20^\circ$ vạch một nét dứt khoát theo cạnh thước → (4) Kiểm tra lại kích thước đã vạch.
- <b>2. Cưa kim loại:</b> dùng để cắt rời kim loại thành từng phần hoặc cắt bỏ phần thừa.
- <b>Quy trình kĩ thuật cưa kim loại (4 bước):</b>
- 1. Chuẩn bị: lắp lưỡi cưa vào khung cưa sao cho <b>răng cưa hướng về phía trước</b> (hướng đẩy cưa), vặn căng vừa phải.
- 2. Kẹp chặt phôi lên ê tô sao cho đường vạch dấu cách má ê tô khoảng $10\text{–}15\ \text{mm}$ (tránh rung và không cắt trúng má ê tô).
- 3. Tư thế đứng thoải mái, góc chân hợp với má ê tô khoảng $45^\circ\text{–}75^\circ$; dùng ngón cái dẫn hướng mở rãnh cưa nhẹ nhàng.
- 4. Đẩy cưa đều tay: khi <b>đẩy tới</b> thì ấn lực để cắt, khi <b>kéo về</b> thì không ấn lực (tránh mòn răng cưa); gần đứt phải đẩy nhẹ và đỡ phôi.
- <b>3. Đục kim loại:</b> dùng lực đập của búa lên đục để tách lớp kim loại thừa (đục rãnh, chặt đứt phôi mỏng, làm phẳng thô).
- <b>Quy trình:</b> kẹp chặt phôi trên ê tô → cầm búa ở gần cuối cán, cầm đục chắc chắn đặt lưỡi đục hợp với mặt phôi một góc khoảng $30^\circ\text{–}35^\circ$ → mắt nhìn vào <b>lưỡi đục</b> (không nhìn vào đầu đục) và đánh búa đều tay.
- <b>4. Dũa kim loại:</b> dùng dũa để tạo độ nhẵn, phẳng và đạt kích thước chính xác cho bề mặt chi tiết (dũa dẹt, dũa tròn, dũa tam giác, dũa bán nguyệt).
- <b>Quy trình kĩ thuật dũa kim loại (4 bước):</b>
- 1. Chọn loại dũa phù hợp hình dạng bề mặt (mặt phẳng dùng dũa dẹt, lỗ tròn dùng dũa tròn…).
- 2. Kẹp phôi chắc chắn trên ê tô, mặt cần dũa nhô cao hơn má ê tô khoảng $10\text{–}20\ \text{mm}$.
- 3. Cầm dũa đúng kĩ thuật (tay thuận nắm cán dũa, tay kia đặt lên đầu dũa), đẩy dũa thăng bằng.
- 4. Đẩy dũa tiến lên có lực ấn để cắt gọt, kéo về nhẹ tay không ấn; dùng thước kiểm tra độ phẳng và kích thước.
! <b>Quy tắc an toàn khi gia công cơ khí bằng tay:</b>
- Mặc quần áo gọn gàng, đeo kính bảo hộ khi cưa, đục, dũa (tránh phoi kim loại bắn vào mắt).
- Kẹp phôi thật chặt trên ê tô trước khi thao tác; không dùng dũa không có cán hoặc cán bị nứt vỡ; không dùng búa lỏng cán.
- Khi đục phải có lưới chắn phoi phía trước để không bắn vào người khác.
- <b>Tuyệt đối không dùng miệng thổi hoặc tay trần gạt phoi</b> (mạt kim loại sắc nhọn dễ gây đứt tay hoặc bay vào mắt), phải dùng chổi quét chuyên dụng.
### 2. Ví dụ minh hoạ
?? Khi lắp lưỡi cưa vào khung cưa tay, vì sao phải lắp sao cho các răng cưa hướng về phía trước (hướng đẩy ra xa người)?
=> Vì thao tác cưa kim loại dùng lực đẩy khi <b>đưa cưa về phía trước</b> (lực đẩy khỏe và ổn định hơn lực kéo).
=> Lắp răng cưa hướng về phía trước giúp lưỡi cưa cắt ngọt khi đẩy và không bị kẹt, gãy lưỡi.
?? Khi dũa mặt phẳng một thanh thép, vì sao người thợ phải ấn lực đều hai tay khi đẩy tới và nhấc nhẹ (không ấn lực) khi kéo về?
=> Răng dũa chỉ có góc cắt theo chiều đẩy tới. Khi đẩy tới cần ấn lực và giữ thăng bằng để bề mặt phẳng đều, không bị vát hai đầu.
=> Khi kéo về không ấn lực giúp răng dũa không bị cùn, mẻ và không làm xước bề mặt vừa gia công.
?? Trong giờ thực hành, bạn Nam thấy nhiều mạt sắt bám trên phôi sau khi dũa nên định cúi xuống thổi cho sạch. Em hãy nhận xét và khuyên bạn cách làm đúng.
=> Hành động dùng miệng thổi phoi kim loại là <b>rất nguy hiểm</b> vì phoi sắt sắc nhọn có thể bay ngược vào mắt gây tổn thương giác mạc hoặc hít vào đường hô hấp.
=> Cách làm đúng: dùng <b>chổi quét phoi</b> hoặc bàn chải sắt chuyên dụng để làm sạch phôi và bàn nguội.
?? Khi đục kim loại, em cần chú ý góc nghiêng của đục và tầm nhìn của mắt như thế nào để vừa chính xác vừa an toàn?
=> Đặt đục nghiêng khoảng $30^\circ\text{–}35^\circ$ so với mặt phẳng phôi (nghiêng quá lớn đục sẽ cắm sâu vào phôi, nghiêng quá nhỏ đục dễ trượt khỏi bề mặt gây nguy hiểm).
=> Mắt luôn nhìn vào <b>lưỡi đục tiếp xúc với phôi</b> để kiểm soát đường cắt, đồng thời dựng lưới chắn phoi phía trước.
### 3. Lỗi hay gặp
x Lắp ngược lưỡi cưa (răng cưa hướng về phía cán cầm) làm lưỡi không ăn phôi khi đẩy, dễ gãy lưỡi.
x Kẹp phôi quá cao so với má ê tô khi cưa hoặc dũa khiến phôi rung lắc mạnh, phát tiếng kêu chói tai và đường cắt bị lệch.
x Quên đeo kính bảo hộ hoặc dùng tay trần phủi phoi kim loại.
### 4. Mẹo nhớ
> Cưa & Dũa: <b>Đẩy tới ấn lực – Kéo về thả lỏng</b>.
> An toàn nguội: "Kẹp chặt – Đeo kính – Không thổi phoi – Dụng cụ đủ cán".

## Bài 9. Ngành nghề trong lĩnh vực cơ khí
### 1. Lý thuyết trọng tâm
- Lĩnh vực cơ khí đóng vai trò nền tảng cho mọi ngành công nghiệp (chế tạo máy, ô tô, đóng tàu, hàng không, robot, thiết bị y tế…).
! Các nhóm ngành nghề phổ biến trong lĩnh vực cơ khí gồm: <b>Kĩ sư cơ khí</b>, <b>Kĩ thuật viên cơ khí</b> và <b>Thợ cơ khí</b>.
| Nhóm ngành nghề | Công việc chính | Yêu cầu trình độ & phẩm chất |
| <b>Kĩ sư cơ khí</b> | Nghiên cứu, thiết kế, tính toán sản phẩm cơ khí; lập quy trình công nghệ; giám sát và chỉ đạo sản xuất, vận hành | Tốt nghiệp đại học trở lên; tư duy logic, sáng tạo, giỏi Toán – Vật lí, sử dụng thành thạo phần mềm CAD/CAM |
| <b>Kĩ thuật viên cơ khí</b> | Hỗ trợ kĩ sư thiết kế, vẽ kĩ thuật; kiểm tra chất lượng sản phẩm; giám sát, bảo dưỡng dây chuyền thiết bị | Tốt nghiệp cao đẳng hoặc trung cấp; hiểu bản vẽ kĩ thuật, tỉ mỉ, am hiểu vận hành máy móc |
| <b>Thợ cơ khí</b> (thợ tiện, phay, hàn, nguội, lắp ráp, sửa chữa…) | Trực tiếp gia công chi tiết bằng máy công cụ (tiện, phay, CNC…) hoặc dụng cụ cầm tay; lắp ráp, bảo dưỡng, sửa chữa | Được đào tạo nghề (sơ cấp/trung cấp nghề); khéo tay, cẩn thận, có sức khỏe tốt, tuân thủ nghiêm an toàn lao động |
- <b>Những yêu cầu chung đối với người làm nghề cơ khí:</b>
- Có kiến thức về khoa học tự nhiên (Toán, Vật lí), đọc hiểu bản vẽ kĩ thuật và vật liệu.
- Có tác phong công nghiệp: cẩn thận, tỉ mỉ, kiên trì, kỉ luật cao và đặc biệt tuân thủ quy tắc an toàn lao động.
- Có sức khỏe tốt, khả năng làm việc nhóm và sẵn sàng học hỏi công nghệ mới (tự động hóa, máy CNC, robot công nghiệp).
### 2. Ví dụ minh hoạ
?? Trong một nhà máy sản xuất ô tô, hãy phân biệt nhiệm vụ của kĩ sư cơ khí và thợ cơ khí.
=> <b>Kĩ sư cơ khí:</b> thiết kế kết cấu khung gầm, động cơ trên máy tính, tính toán độ bền, lập quy trình công nghệ lắp ráp và quản lí dây chuyền.
=> <b>Thợ cơ khí:</b> trực tiếp vận hành máy gia công, hàn khung xe, lắp ráp các cụm chi tiết và kiểm tra, sửa chữa theo đúng bản vẽ và quy trình kĩ thuật.
?? Bạn Minh rất thích tìm hiểu cấu tạo máy móc, học tốt môn Toán và Vật lí, thích vẽ thiết kế 3D trên máy tính. Theo em, bạn Minh phù hợp với ngành nghề nào trong lĩnh vực cơ khí và cần rèn luyện thêm những gì?
=> Bạn Minh có tố chất rất phù hợp để theo học ngành <b>Kĩ sư cơ khí</b> (hoặc Kĩ sư thiết kế cơ khí, Cơ điện tử).
=> Bạn cần tiếp tục học tốt Toán, Vật lí, Công nghệ (đặc biệt là Vẽ kĩ thuật), Tin học, ngoại ngữ và rèn luyện tính cẩn thận, kĩ năng làm việc nhóm.
?? Vì sao tính kỉ luật và ý thức tuân thủ an toàn lao động lại là yêu cầu bắt buộc hàng đầu đối với mọi ngành nghề cơ khí?
=> Vì môi trường cơ khí thường xuyên tiếp xúc với máy công cụ quay tốc độ cao, dao cắt sắc bén, vật nặng, dòng điện và nhiệt độ cao (hàn, đúc).
=> Chỉ một sơ suất nhỏ không tuân thủ quy trình có thể gây tai nạn lao động nghiêm trọng hoặc làm hỏng sản phẩm, thiệt hại kinh tế lớn.
### 3. Lỗi hay gặp
x Cho rằng làm nghề cơ khí chỉ là lao động chân tay nặng nhọc. Thực tế cơ khí hiện đại ứng dụng mạnh mẽ công nghệ số, máy CNC, robot và trí tuệ nhân tạo.
x Nhầm lẫn giữa <b>kĩ thuật viên cơ khí</b> và <b>thợ cơ khí</b> về trình độ đào tạo và phạm vi công việc.
### 4. Mẹo nhớ
> Ba cấp độ ngành cơ khí: <b>Kĩ sư</b> (thiết kế, quản lí) – <b>Kĩ thuật viên</b> (hỗ trợ kĩ thuật, kiểm tra) – <b>Thợ</b> (trực tiếp gia công, lắp ráp).

## Bài 10. Dự án: Gia công chi tiết bằng dụng cụ cầm tay
### 1. Lý thuyết trọng tâm
- <b>Mục tiêu dự án:</b> vận dụng kiến thức vẽ kĩ thuật, vật liệu cơ khí và kĩ năng gia công cơ khí bằng tay (đo, vạch dấu, cưa, dũa, khoan…) để chế tạo một chi tiết cơ khí đơn giản (ví dụ: móc treo đồ, thước ê ke, giá đỡ điện thoại bằng kim loại/nhựa, ke góc…).
! <b>Quy trình thực hiện dự án gia công chi tiết (5 bước):</b>
- 1. <b>Lựa chọn sản phẩm và đọc/lập bản vẽ chi tiết:</b> xác định hình dạng, kích thước, vật liệu phôi và yêu cầu kĩ thuật.
- 2. <b>Chuẩn bị vật liệu và dụng cụ:</b> chọn phôi (thép lá, nhôm tấm hoặc đồng tấm), thước lá, mũi vạch, ê tô, cưa tay, dũa dẹt/tròn, búa, kính bảo hộ, chổi quét phoi.
- 3. <b>Lập quy trình gia công:</b> sắp xếp trình tự các nguyên công hợp lí (làm phẳng phôi → đo và vạch dấu → cưa cắt tạo hình → dũa phẳng và làm tù cạnh → khoan lỗ/uốn tạo hình nếu có → hoàn thiện bề mặt).
- 4. <b>Tiến hành gia công:</b> thực hiện đúng kĩ thuật từng bước, thường xuyên đo kiểm kích thước và tuân thủ tuyệt đối an toàn lao động.
- 5. <b>Kiểm tra, đánh giá và báo cáo sản phẩm:</b> kiểm tra độ chính xác kích thước, độ phẳng, tính thẩm mĩ (cạnh không sắc, không bavia) và rút kinh nghiệm.
- <b>Tiêu chí đánh giá sản phẩm gia công:</b>
| Tiêu chí | Yêu cầu đạt được |
| Hình dạng & kích thước | Đúng hình dạng bản vẽ, sai số kích thước trong giới hạn cho phép |
| Chất lượng bề mặt | Bề mặt phẳng, nhẵn, không cong vênh, đã làm tù các cạnh sắc |
| An toàn & kỉ luật | Thực hiện đúng quy trình, không để xảy ra mất an toàn, vệ sinh sạch nơi làm việc |
### 2. Ví dụ minh hoạ
?? Lập quy trình gia công một chiếc <b>ke góc chữ L</b> đơn giản từ một thanh nhôm phẳng kích thước $100 \times 20 \times 2\ \text{mm}$ có 2 lỗ bắt vít $\varnothing 5$.
=> <b>Bước 1 (Chuẩn bị):</b> Phôi nhôm phẳng $100 \times 20 \times 2\ \text{mm}$, thước lá, mũi vạch, chấm dấu, ê tô, dũa dẹt, máy khoan tay (mũi khoan $\varnothing 5$), búa gỗ/nhựa, kính bảo hộ.
=> <b>Bước 2 (Đo và vạch dấu):</b> Vạch đường gấp ở chính giữa ($50\ \text{mm}$) và xác định tâm 2 lỗ bắt vít, dùng chấm dấu tạo lỗ mồi ở tâm.
=> <b>Bước 3 (Gia công lỗ và cạnh):</b> Khoan 2 lỗ $\varnothing 5$, dùng dũa dẹt làm phẳng các cạnh và vát nhẹ làm tù cạnh sắc.
=> <b>Bước 4 (Uốn tạo góc $90^\circ$):</b> Kẹp chặt phôi lên ê tô đúng đường vạch giữa, dùng búa nhựa/gỗ gõ uốn tạo góc vuông $90^\circ$, kiểm tra bằng ke vuông.
=> <b>Bước 5 (Kiểm tra và hoàn thiện):</b> Đo lại kích thước, độ vuông góc, làm sạch bề mặt.
?? Trong quy trình trên, vì sao nên <b>khoan lỗ trước rồi mới uốn</b> thành chữ L, và vì sao dùng búa gỗ/nhựa khi uốn nhôm?
=> Khoan lỗ khi phôi còn phẳng giúp kẹp phôi chắc chắn, khoan thẳng góc và chính xác hơn nhiều so với khi đã uốn cong.
=> Dùng búa gỗ/nhựa (hoặc lót miếng gỗ) để tránh làm trầy xước, móp méo bề mặt phôi nhôm mềm.
?? Khi kiểm tra sản phẩm sau gia công, nếu thấy cạnh kim loại còn sắc (có bavia), em xử lí thế nào?
=> Kẹp nhẹ phôi lên ê tô (có lót má mềm nếu cần) và dùng <b>dũa mịn</b> dũa nhẹ theo góc $45^\circ$ dọc các cạnh để làm tù cạnh và loại bỏ hoàn toàn bavia sắc nhọn.
### 3. Lỗi hay gặp
x Không lập quy trình gia công trước mà làm ngẫu hứng (ví dụ uốn xong mới khoan hoặc cưa sát nét vạch không chừa lượng dư để dũa).
x Khi cưa cắt không chừa lượng dư ($0{,}5\text{–}1\ \text{mm}$) nên lúc dũa hoàn thiện bị hụt kích thước so với bản vẽ.
### 4. Mẹo nhớ
> Nguyên tắc vàng khi gia công: <b>Vạch dấu chuẩn → Cưa chừa lượng dư → Dũa đúng kích thước → Làm tù cạnh</b>.

# Chương III. An toàn điện

## Bài 11. Tai nạn điện
### 1. Lý thuyết trọng tâm
- <b>Tai nạn điện</b> là những sự cố xảy ra do dòng điện truyền qua cơ thể người (điện giật) hoặc do hồ quang điện (bỏng điện), có thể gây thương tích nặng hoặc tử vong.
! <b>Ba nguyên nhân chính gây ra tai nạn điện:</b>
- 1. <b>Chạm trực tiếp vào vật mang điện:</b> sửa chữa điện không cắt nguồn; chạm vào dây dẫn bị hở lớp cách điện, ổ cắm hở, mối nối không bọc băng keo cách điện; dùng tay ướt chạm vào công tắc/ổ cắm; sử dụng điện thoại đang cắm sạc kém chất lượng.
- 2. <b>Chạm gián tiếp vào máy móc, thiết bị điện bị rò điện ra vỏ:</b> lớp cách điện bên trong thiết bị (máy giặt, tủ lạnh, bình nóng lạnh, vỏ mô tơ…) bị hỏng làm dòng điện truyền ra vỏ kim loại; khi người chạm vào sẽ bị điện giật.
- 3. <b>Vi phạm khoảng cách an toàn đối với lưới điện cao áp và trạm biến áp:</b> dòng điện cao áp có thể phóng qua không khí (hồ quang điện) gây điện giật dù không chạm trực tiếp (ví dụ: thả diều gần đường dây cao áp, trèo cột điện, câu cá dưới đường dây điện, xây nhà vi phạm hành lang lưới điện, lại gần dây điện cao áp bị đứt rơi xuống đất do <b>điện áp bước</b>).
- Ngoài ra còn có nguyên nhân do <b>thiên tai</b> (sét đánh, mưa bão làm đổ cột, đứt dây điện, ngập lụt gây rò điện).
- <b>Tác hại của dòng điện đối với cơ thể người:</b>
- <b>Tác dụng sinh lí (điện giật):</b> kích thích cơ bắp gây co giật, làm tê liệt hệ hô hấp (ngạt thở) và làm rối loạn hoặc ngừng hoạt động của tim (rung tâm thất, ngừng tim).
- <b>Tác dụng nhiệt (bỏng điện):</b> dòng điện lớn hoặc hồ quang điện gây bỏng nặng bề mặt da và tổn thương sâu các cơ quan nội tạng.
- Mức độ nguy hiểm phụ thuộc vào: <b>cường độ dòng điện</b> đi qua cơ thể, <b>thời gian</b> dòng điện đi qua, <b>đường đi</b> của dòng điện (nguy hiểm nhất khi đi qua tim và não) và <b>điện trở cơ thể người</b> (da ướt có điện trở giảm mạnh nên dễ bị giật nặng hơn nhiều so với da khô).
| Cường độ dòng điện xoay chiều (50 Hz) | Tác động lên cơ thể người |
| Dưới $1\ \text{mA}$ | Chưa có cảm giác rõ rệt |
| $1\text{–}10\ \text{mA}$ | Bắt đầu có cảm giác tê, cơ co nhẹ, vẫn tự thoát ra được |
| $10\text{–}25\ \text{mA}$ | Cơ co cứng mạnh, khó tự rút tay khỏi vật mang điện |
| $25\text{–}100\ \text{mA}$ | Rất nguy hiểm: tê liệt hô hấp, có thể ngừng tim nếu kéo dài |
| Trên $100\ \text{mA}$ | Cực kì nguy hiểm: rung tâm thất, ngừng tim nhanh chóng, bỏng nặng |
### 2. Ví dụ minh hoạ
?? Hãy phân loại các tình huống sau thuộc nhóm nguyên nhân gây tai nạn điện nào: (a) Em bé thọc que sắt vào lỗ ổ cắm điện; (b) Người sử dụng chạm vào vỏ kim loại của máy giặt đang bị rò điện; (c) Trẻ em thả diều vướng vào đường dây điện 110 kV.
=> (a) Thọc que sắt vào ổ cắm: <b>Chạm trực tiếp vào vật mang điện</b>.
=> (b) Chạm vào vỏ máy giặt rò điện: <b>Chạm gián tiếp vào thiết bị bị rò điện ra vỏ</b>.
=> (c) Thả diều vướng đường dây 110 kV: <b>Vi phạm khoảng cách an toàn lưới điện cao áp</b>.
?? Vì sao khi tay đang ướt mà chạm vào công tắc hoặc ổ cắm điện bị hở lại nguy hiểm hơn rất nhiều so với khi tay khô?
=> Nước (nhất là nước máy, mồ hôi có chứa ion muối) dẫn điện rất tốt, làm <b>giảm mạnh điện trở của da người</b>.
=> Theo định luật Ohm $I = \dfrac{U}{R}$, khi điện áp $U$ ($220\ \text{V}$) không đổi mà điện trở $R$ giảm mạnh thì cường độ dòng điện $I$ chạy qua cơ thể tăng vọt, dễ gây điện giật chết người.
?? Khi thấy một sợi dây điện cao áp bị đứt rơi xuống đất sau cơn bão, em cần làm gì? Có được chạy lại gần để kéo dây ra chỗ khác không?
=> <b>Tuyệt đối không lại gần</b> (giữ khoảng cách an toàn ít nhất $10\ \text{m}$ trở lên), không dùng bất kì vật gì chạm vào dây điện vì có nguy cơ bị phóng điện hoặc bị giật do <b>điện áp bước</b> trên mặt đất ẩm.
=> Cách xử lí đúng: lập tức cảnh báo mọi người xung quanh tránh xa khu vực đó và báo ngay cho người lớn hoặc ngành điện lực (tổng đài điện lực) để cắt nguồn và xử lí.
### 3. Lỗi hay gặp
x Cho rằng điện áp sinh hoạt $220\ \text{V}$ chỉ gây tê nhẹ chứ không chết người. Thực tế điện áp $220\ \text{V}$ hoàn toàn có thể gây tử vong chỉ trong vài giây.
x Nghĩ rằng lưới điện cao áp chỉ giật khi chạm tay trực tiếp vào dây. Thực tế điện cao áp có thể phóng hồ quang qua không khí từ khoảng cách vài mét.
### 4. Mẹo nhớ
> Ba nguyên nhân tai nạn điện: <b>Chạm trực tiếp – Chạm gián tiếp (rò vỏ) – Vi phạm khoảng cách cao áp</b>.
> Da ướt → $R$ giảm → $I$ tăng mạnh → <b>cực kì nguy hiểm</b>.

## Bài 12. Biện pháp an toàn điện
### 1. Lý thuyết trọng tâm
- Phòng ngừa tai nạn điện cần thực hiện đồng bộ trong cả 3 giai đoạn: <b>lắp đặt</b>, <b>sử dụng</b> và <b>sửa chữa</b> điện, kết hợp với việc dùng đúng <b>dụng cụ bảo vệ an toàn điện</b>.
! <b>1. Biện pháp an toàn khi lắp đặt điện:</b>
- Chọn dây dẫn, cầu dao, aptomat (CB), ổ cắm có thông số định mức phù hợp công suất và có vỏ cách điện tốt.
- Lắp đặt đường dây đúng tiêu chuẩn (luồn trong ống nhựa cách điện), lắp thiết bị đóng cắt và bảo vệ (aptomat chống giật RCCB/RCBO, cầu chì) trên <b>dây pha (dây nóng)</b>.
- Lắp ổ cắm ở vị trí cao ráo, xa tầm với trẻ nhỏ, có nắp che an toàn; thực hiện <b>nối đất</b> cho vỏ kim loại của các thiết bị điện (máy giặt, tủ lạnh, bình nóng lạnh).
! <b>2. Biện pháp an toàn khi sử dụng điện:</b>
- Kiểm tra định kì cách điện của dây dẫn và đồ dùng điện; không dùng thiết bị bị nứt vỡ vỏ, hở dây.
- Không chạm tay ướt vào thiết bị điện, ổ cắm; không đứng trên nền ẩm ướt khi đóng cắt điện.
- Không cắm quá nhiều thiết bị công suất lớn vào cùng một ổ cắm (tránh quá tải, chập cháy); rút phích cắm bằng cách cầm vào <b>thân phích</b>, không giật dây.
- Giữ khoảng cách an toàn với lưới điện cao áp, trạm biến áp; không thả diều, đốt rác, trèo cây gần đường dây điện; ngắt bình nóng lạnh trước khi tắm (nếu không có chống giật đảm bảo).
! <b>3. Biện pháp an toàn khi sửa chữa điện:</b>
- <b>Bước 1:</b> Cắt nguồn điện (ngắt cầu dao, aptomat, rút phích cắm) và <b>treo biển báo</b> "Cấm đóng điện! Đang có người sửa chữa".
- <b>Bước 2:</b> Dùng <b>bút thử điện</b> kiểm tra chắc chắn không còn điện trên mạch.
- <b>Bước 3:</b> Sử dụng đầy đủ dụng cụ bảo vệ an toàn điện (kìm, tua vít có tay cầm cách điện, găng tay, giày/ủng, thảm cao su cách điện).
- <b>4. Một số dụng cụ bảo vệ an toàn điện phổ biến:</b>
| Dụng cụ | Công dụng chính | Lưu ý khi sử dụng |
| <b>Bút thử điện</b> | Kiểm tra nhanh dây dẫn, ổ cắm, vỏ thiết bị có điện áp hay không | Tay chạm vào nắp kim loại ở đuôi bút, không chạm đầu kim loại; kiểm tra bút trên nguồn biết trước còn tốt |
| <b>Găng tay, ủng, thảm cao su cách điện</b> | Cách li cơ thể người với vật mang điện và với đất | Kiểm tra không rách thủng, luôn giữ khô ráo, sạch sẽ |
| <b>Kìm, tua vít, cờ lê cách điện</b> | Thao tác cắt, tuốt dây, vặn ốc trên mạch điện an toàn | Chỉ cầm vào phần cán bọc nhựa cách điện, không dùng khi cán bị nứt vỡ |
| <b>Sào cách điện</b> | Đóng cắt cầu dao cao áp hoặc tách dây điện từ xa | Giữ khô ráo, dùng đúng cấp điện áp quy định |
### 2. Ví dụ minh hoạ
?? Hãy giải thích tác dụng của việc <b>nối đất</b> vỏ kim loại của máy giặt, tủ lạnh và bình nóng lạnh.
=> Khi thiết bị bị rò điện ra vỏ kim loại, dòng điện rò sẽ theo dây nối đất truyền xuống đất (vì điện trở dây nối đất rất nhỏ so với điện trở cơ thể người) và kích hoạt aptomat chống giật ngắt nguồn.
=> Nhờ đó người sử dụng vô tình chạm vào vỏ thiết bị sẽ không bị điện giật.
?? Trước khi thay một bóng đèn bị hỏng trên trần nhà, em cần thực hiện những bước an toàn nào?
=> <b>Bước 1:</b> Tắt công tắc đèn và tốt nhất là <b>ngắt aptomat</b> nhánh chiếu sáng (đề phòng công tắc lắp nhầm vào dây trung tính).
=> <b>Bước 2:</b> Đứng trên thang gỗ/nhựa khô chắc chắn (không đứng trên ghế kim loại ẩm ướt), tay khô ráo.
=> <b>Bước 3:</b> Nếu phải đụng vào đui đèn hay dây dẫn, dùng bút thử điện kiểm tra chắc chắn không còn điện rồi mới thao tác thay bóng.
?? Khi sử dụng <b>bút thử điện</b> để kiểm tra một ổ cắm điện 220 V, vì sao ta phải đặt ngón tay chạm vào nắp kim loại ở đầu trên của bút mà không bị giật?
=> Khi chạm tay vào nắp kim loại ở đuôi bút, mạch điện kín được tạo thành từ dây pha → đầu bút → điện trở hạn dòng rất lớn (vài trăm $\text{k}\Omega$ đến vài $\text{M}\Omega$) → bóng đèn báo neon → cơ thể người → đất.
=> Nhờ điện trở bên trong bút rất lớn, cường độ dòng điện chạy qua người cực nhỏ (dưới $1\ \text{mA}$), đủ làm sáng đèn báo nhưng hoàn toàn an toàn, không gây giật.
### 3. Lỗi hay gặp
x Chỉ tắt công tắc đèn mà không ngắt aptomat hoặc không dùng bút thử điện kiểm tra trước khi sửa chữa (nếu thợ lắp nhầm công tắc trên dây trung tính thì đui đèn vẫn còn điện áp $220\ \text{V}$).
x Nắm vào dây điện kéo mạnh để rút phích cắm khỏi ổ điện, làm đứt ngầm hoặc tuột lõi đồng gây chập điện, rò điện.
x Dùng găng tay vải thường hoặc găng tay cao su mỏng (găng rửa bát) thay cho găng tay cách điện chuyên dụng.
### 4. Mẹo nhớ
> Sửa chữa điện 3 bước vàng: <b>Cắt nguồn (treo biển) → Thử bút điện → Dùng đồ cách điện</b>.
> Thiết bị vỏ kim loại luôn cần <b>nối đất</b> và <b>aptomat chống giật</b>.

## Bài 13. Sơ cứu người bị tai nạn điện
### 1. Lý thuyết trọng tâm
- Khi có người bị tai nạn điện, việc <b>sơ cứu kịp thời và đúng phương pháp</b> trong những phút đầu tiên có ý nghĩa quyết định đến tính mạng nạn nhân.
! <b>Quy trình 4 bước sơ cứu người bị tai nạn điện:</b>
- <b>Bước 1: Tách nạn nhân ra khỏi nguồn điện</b> (nhanh chóng nhưng phải đảm bảo an toàn tuyệt đối cho người cứu):
- <b>Với lưới điện hạ áp (220 V / 380 V):</b>
  - Nhanh chóng cắt nguồn điện (ngắt cầu dao, aptomat, rút phích cắm, tháo cầu chì).
  - Nếu không thể cắt nguồn ngay: người cứu phải đứng trên vật cách điện khô (ván gỗ khô, thảm cao su, dép khô) và dùng <b>vật cách điện khô</b> (gậy gỗ khô, tre khô, thanh nhựa) gạt dây điện ra khỏi nạn nhân, hoặc nắm vào phần <b>quần áo khô</b> của nạn nhân để kéo ra.
  - <b>Tuyệt đối không</b> dùng tay trần chạm vào da thịt nạn nhân khi chưa tách khỏi nguồn điện, không dùng vật kim loại hoặc vật ẩm ướt để gạt dây điện.
- <b>Với lưới điện cao áp:</b> tuyệt đối không tự ý lại gần mà phải lập tức gọi điện lực cắt nguồn và giữ khoảng cách an toàn.
- <b>Bước 2: Kiểm tra tình trạng nạn nhân:</b>
- Đặt nạn nhân nằm ngửa ở nơi thoáng mát, bằng phẳng; nới lỏng quần áo, thắt lưng, tháo vật cản trong miệng (răng giả, đờm dãi).
- Kiểm tra <b>ý thức</b> (gọi, vỗ nhẹ vai), <b>hô hấp</b> (nghe hơi thở, nhìn lồng ngực có phập phồng không) và <b>tuần hoàn</b> (bắt mạch cảnh ở cổ hoặc mạch cổ tay).
- <b>Bước 3: Tiến hành sơ cứu tùy theo tình trạng nạn nhân:</b>
- Nếu nạn nhân <b>còn tỉnh, tự thở được</b>: để nằm nghỉ nơi thoáng khí, ủ ấm, theo dõi liên tục và gọi y tế kiểm tra (vì biến chứng tim mạch có thể xuất hiện muộn).
- Nếu nạn nhân <b>bất tỉnh, ngừng thở nhưng còn mạch</b>: tiến hành <b>hô hấp nhân tạo (thổi ngạt)</b>.
- Nếu nạn nhân <b>bất tỉnh, ngừng thở và ngừng tim (không thấy mạch)</b>: tiến hành kết hợp <b>ép tim ngoài lồng ngực và hô hấp nhân tạo (CPR)</b>.
- <b>Kĩ thuật ép tim ngoài lồng ngực và thổi ngạt chuẩn:</b>
  - <b>Ép tim ngoài lồng ngực:</b> đặt gót bàn tay lên $1/2$ dưới xương ức (giữa hai núm vú), chồng bàn tay kia lên trên, duỗi thẳng cánh tay, ép thẳng góc xuống sâu khoảng $5\ \text{cm}$ với tần số $100\text{–}120\ \text{lần/phút}$.
  - <b>Thổi ngạt (miệng – miệng):</b> ngửa đầu, nâng cằm nạn nhân để khai thông đường thở, bịt chặt mũi nạn nhân, hít hơi sâu áp kín miệng thổi đều trong khoảng 1 giây cho đến khi thấy lồng ngực nạn nhân phồng lên.
  - <b>Tỉ lệ phối hợp chuẩn:</b> cứ <b>30 lần ép tim</b> kết hợp <b>2 lần thổi ngạt</b> (lặp lại liên tục cho đến khi nạn nhân tự thở lại hoặc nhân viên y tế đến tiếp nhận).
- <b>Bước 4: Gọi cấp cứu (115) và đưa nạn nhân đến cơ sở y tế gần nhất</b> (nên nhờ người xung quanh gọi cấp cứu 115 ngay từ đầu trong lúc mình tiến hành sơ cứu).
### 2. Ví dụ minh hoạ
?? Khi thấy một người bị điện giật do tay chạm vào dây điện sinh hoạt $220\ \text{V}$ bị hở trong nhà, ổ aptomat lại ở phòng khác hơi xa. Em nên làm gì đầu tiên?
=> Nếu chạy sang phòng khác ngắt aptomat chỉ mất vài giây thì ưu tiên <b>ngắt ngay aptomat tổng</b> vì đó là cách an toàn và triệt để nhất.
=> Nếu ở ngay cạnh có gậy gỗ khô hoặc thanh nhựa khô và em đi dép khô, có thể đứng trên nền khô dùng gậy khô <b>gạt dây điện ra khỏi nạn nhân</b> thật nhanh rồi nhờ người cắt nguồn điện và gọi 115.
=> Tuyệt đối không dùng tay không kéo nạn nhân khi dây điện vẫn còn dính vào người họ.
?? Tại sao khi thực hiện hô hấp nhân tạo (thổi ngạt), người cứu phải <b>ngửa đầu, nâng cằm</b> nạn nhân và <b>bịt mũi</b> nạn nhân trước khi thổi?
=> Ngửa đầu, nâng cằm giúp đẩy gốc lưỡi lên, <b>khai thông đường thở</b> để không khí dễ dàng đi vào phổi.
=> Bịt chặt hai lỗ mũi giúp hơi thổi vào không bị thoát ngược ra đường mũi mà đi thẳng xuống phổi nạn nhân.
?? Một người bị điện giật sau khi được tách khỏi nguồn điện đã tỉnh táo lại, nói chuyện bình thường. Gia đình định cho nghỉ ở nhà không cần đi khám. Em có đồng ý không? Vì sao?
=> <b>Không đồng ý.</b> Dù nạn nhân đã tỉnh lại, dòng điện đi qua cơ thể vẫn có thể gây tổn thương âm thầm bên trong (rối loạn nhịp tim muộn, tổn thương cơ tim, bỏng nội tạng).
=> Cần để nạn nhân nằm nghỉ, không đi lại vận động mạnh và vẫn phải <b>đưa đến cơ sở y tế</b> để bác sĩ theo dõi, kiểm tra.
### 3. Lỗi hay gặp
x Hoảng loạn lao vào dùng tay không kéo nạn nhân đang dính điện, khiến chính người cứu cũng bị điện giật.
x Ngừng ép tim và thổi ngạt quá sớm (chỉ làm vài phút thấy nạn nhân chưa tỉnh đã bỏ cuộc). Phải kiên trì thực hiện liên tục cho đến khi nạn nhân tự thở lại hoặc có nhân viên y tế thay thế.
x Ép tim sai vị trí (ép lên bụng hoặc quá lệch sang trái gây gãy xương sườn) hoặc gập khuỷu tay khiến lực ép không đủ sâu.
### 4. Mẹo nhớ
> 4 bước sơ cứu điện giật: <b>Tách nguồn → Kiểm tra → Sơ cứu (30 ép tim : 2 thổi ngạt) → Chuyển y tế (115)</b>.
> Nguyên tắc cứu người: <b>An toàn cho mình trước, rồi mới cứu nạn nhân</b>.

# Chương IV. Kĩ thuật điện

## Bài 14. Khái quát về mạch điện
### 1. Lý thuyết trọng tâm
- <b>Mạch điện</b> là tập hợp các phần tử điện được nối với nhau bằng dây dẫn điện tạo thành một vòng kín để dòng điện chạy qua và thực hiện một chức năng nhất định.
! <b>Cấu trúc chung của một mạch điện gồm 4 bộ phận chính:</b>
| Bộ phận | Chức năng chính | Ví dụ thực tế |
| <b>1. Nguồn điện</b> | Cung cấp năng lượng điện cho toàn mạch hoạt động | Pin, ắc quy, máy phát điện, nguồn lưới $220\ \text{V}$ |
| <b>2. Thiết bị đóng cắt và bảo vệ</b> | Đóng cắt dòng điện theo ý muốn; tự động ngắt mạch khi quá tải hoặc ngắn mạch (chập điện) | Công tắc, cầu dao, aptomat (CB), cầu chì |
| <b>3. Dây dẫn điện</b> | Kết nối các bộ phận và truyền tải điện năng từ nguồn đến tải | Dây đồng bọc nhựa PVC, dây cáp điện |
| <b>4. Phụ tải (Tải tiêu thụ)</b> | Biến đổi điện năng thành các dạng năng lượng khác (quang năng, nhiệt năng, cơ năng…) phục vụ con người | Bóng đèn, quạt điện, nồi cơm điện, động cơ điện |
- <b>Mạch điện điều khiển:</b> là mạch điện có chức năng điều khiển hoạt động của phụ tải (đóng/ngắt, tăng/giảm tốc độ, đổi chiều quay…) một cách thủ công hoặc tự động.
! <b>Cấu trúc của mạch điện điều khiển gồm 3 khối cơ bản:</b>
- 1. <b>Nguồn điện:</b> cấp điện cho khối điều khiển và phụ tải.
- 2. <b>Khối điều khiển (Bộ phận điều khiển):</b> tiếp nhận tín hiệu điều khiển (từ công tắc, nút nhấn, cảm biến…) để xử lí và ra lệnh đóng/cắt hoặc điều chỉnh phụ tải.
- 3. <b>Phụ tải (Đối tượng điều khiển):</b> nhận điện năng qua khối điều khiển để thực hiện công việc (đèn sáng, quạt quay, bơm nước chạy, chuông kêu…).
- <b>Phân loại mạch điện điều khiển:</b>
- <b>Mạch điều khiển bằng tay (thủ công):</b> con người trực tiếp tác động lên công tắc, nút nhấn, chiết áp (ví dụ: bật công tắc đèn học, vặn số quạt máy).
- <b>Mạch điều khiển tự động:</b> tự động đóng cắt phụ tải nhờ các cảm biến và mạch điện tử mà không cần con người can thiệp trực tiếp (ví dụ: đèn đường tự bật khi trời tối, máy bơm tự chạy khi đất khô).
### 2. Ví dụ minh hoạ
?? Hãy xác định 4 bộ phận cơ bản trong mạch điện của một chiếc <b>đèn pin</b> cầm tay thông thường.
=> <b>Nguồn điện:</b> các viên pin đặt bên trong thân đèn.
=> <b>Thiết bị đóng cắt:</b> công tắc gạt/nhấn trên thân đèn pin.
=> <b>Dây dẫn điện:</b> các thanh dẫn đồng/lò xo nối cực pin với công tắc và bóng đèn.
=> <b>Phụ tải:</b> bóng đèn LED (biến đổi điện năng thành quang năng).
?? Phân tích cấu trúc 3 khối của mạch điện điều khiển <b>đèn hành lang tự động bật khi có người đi qua</b>.
=> <b>Nguồn điện:</b> lưới điện xoay chiều $220\ \text{V}$ (và bộ đổi nguồn hạ áp nuôi mạch cảm biến).
=> <b>Khối điều khiển:</b> mô đun cảm biến chuyển động hồng ngoại (PIR) tích hợp rơ le đóng cắt.
=> <b>Phụ tải:</b> bóng đèn chiếu sáng hành lang.
?? Trong mạch điện gia đình, vì sao cầu chì hoặc aptomat có vai trò bảo vệ đặc biệt quan trọng?
=> Khi xảy ra sự cố <b>ngắn mạch (chập điện)</b> hoặc <b>quá tải</b>, cường độ dòng điện tăng lên rất lớn làm nóng chảy vỏ dây dẫn, có thể gây cháy nổ và hư hỏng đồ dùng điện.
=> Cầu chì (đứt dây chảy) hoặc aptomat (tự động nhảy ngắt mạch) sẽ cắt ngay nguồn điện để bảo vệ an toàn cho người và thiết bị.
### 3. Lỗi hay gặp
x Nhầm lẫn vai trò của <b>dây dẫn</b> với <b>nguồn điện</b> (dây dẫn chỉ truyền tải chứ không tạo ra điện năng).
x Quên thiết bị đóng cắt và bảo vệ khi liệt kê 4 bộ phận cơ bản của mạch điện thực tế.
### 4. Mẹo nhớ
> 4 phần tử mạch điện cơ bản: <b>Nguồn – Đóng cắt & Bảo vệ – Dây dẫn – Tải</b>.
> Mạch điều khiển: <b>Nguồn → Khối điều khiển → Phụ tải</b>.

## Bài 15. Cảm biến và mô đun cảm biến
### 1. Lý thuyết trọng tâm
- <b>Cảm biến (Sensor)</b> là thiết bị dùng để cảm nhận sự thay đổi của các đại lượng vật lí, hóa học, sinh học từ môi trường bên ngoài (ánh sáng, nhiệt độ, độ ẩm, chuyển động, âm thanh, khí gas…) và <b>biến đổi chúng thành tín hiệu điện</b>.
- <b>Một số loại cảm biến thông dụng trong đời sống:</b>
| Loại cảm biến | Đại lượng đầu vào cảm nhận | Ứng dụng thực tế |
| <b>Cảm biến ánh sáng</b> (quang trở LDR, điốt quang) | Cường độ ánh sáng (sáng / tối) | Đèn đường tự bật khi trời tối, tự tắt khi trời sáng; tự chỉnh độ sáng màn hình điện thoại |
| <b>Cảm biến nhiệt độ</b> (nhiệt điện trở NTC/PTC, cặp nhiệt điện) | Nhiệt độ môi trường hoặc vật thể | Điều hòa nhiệt độ, tủ lạnh, bàn là, hệ thống báo cháy, quạt tự bật khi trời nóng |
| <b>Cảm biến độ ẩm</b> (độ ẩm đất, độ ẩm không khí) | Độ ẩm của đất hoặc không khí | Hệ thống tưới cây tự động, máy hút ẩm, nhà kính nông nghiệp thông minh |
| <b>Cảm biến hồng ngoại / chuyển động (PIR)</b> | Tia hồng ngoại phát ra từ cơ thể người hoặc vật chuyển động | Đèn cầu thang tự sáng khi có người, cửa kính siêu thị tự mở, vòi nước cảm ứng, hệ thống chống trộm |
! <b>Mô đun cảm biến</b> là mạch điện tử tích hợp sẵn cảm biến và các linh kiện phụ trợ (mạch xử lí tín hiệu, biến trở chỉnh ngưỡng, đèn LED báo trạng thái, rơ le đóng cắt) để dễ dàng lắp ráp và điều khiển trực tiếp các phụ tải điện.
- <b>Cấu tạo chung của một mô đun cảm biến gồm 3 phần chính:</b>
- 1. <b>Đầu dò cảm biến:</b> thu nhận tín hiệu từ môi trường (ánh sáng, nhiệt độ, độ ẩm…).
- 2. <b>Mạch điện tử xử lí tín hiệu & chiết áp (biến trở) chỉnh ngưỡng:</b> so sánh tín hiệu cảm biến với ngưỡng cài đặt để đưa ra lệnh điều khiển; xoay chiết áp giúp tăng/giảm độ nhạy.
- 3. <b>Phần tử đóng cắt (Rơ le – Relay) và các cực đấu nối:</b> đóng hoặc cắt nguồn điện cấp cho phụ tải (đèn, quạt, máy bơm, còi báo…).
- <b>Kí hiệu các chân đấu nối thường gặp trên mô đun cảm biến:</b>
- Đầu vào cấp nguồn cho mô đun: cực dương ($\text{VCC}$ hoặc $+$) và cực âm ($\text{GND}$ hoặc $-$), thường dùng nguồn một chiều $5\ \text{V}$ hoặc $12\ \text{V}$.
- Đầu ra tiếp điểm rơ le nối với tải: thường có 3 cực $\text{COM}$ (chân chung), $\text{NO}$ (thường mở – đóng lại khi rơ le kích hoạt) và $\text{NC}$ (thường đóng – mở ra khi rơ le kích hoạt).
### 2. Ví dụ minh hoạ
?? Hãy chọn loại mô đun cảm biến phù hợp cho mỗi ứng dụng sau: (a) Đèn ngủ tự động sáng khi tắt đèn phòng; (b) Quạt thông gió tự chạy khi nhiệt độ nhà kính vượt quá $35^\circ\text{C}$; (c) Máy bơm nước tự tưới khi đất trong chậu cây bị khô; (d) Chuông báo động reo khi có người lạ đột nhập ban đêm.
=> (a) Đèn ngủ tự sáng khi tối → <b>Mô đun cảm biến ánh sáng</b>.
=> (b) Quạt tự chạy khi nhiệt độ cao → <b>Mô đun cảm biến nhiệt độ</b>.
=> (c) Máy bơm tự tưới khi đất khô → <b>Mô đun cảm biến độ ẩm đất</b>.
=> (d) Chuông báo khi có người đột nhập → <b>Mô đun cảm biến hồng ngoại (chuyển động PIR)</b>.
?? Vì sao trong thực hành và lắp đặt dân dụng, người ta thường dùng <b>mô đun cảm biến</b> thay vì chỉ mua riêng một linh kiện cảm biến rời (ví dụ quang trở)?
=> Linh kiện cảm biến rời chỉ tạo ra tín hiệu điện rất yếu, không đủ công suất để bật tắt trực tiếp bóng đèn hay máy bơm.
=> Mô đun cảm biến đã tích hợp sẵn mạch khuếch đại/so sánh, chiết áp chỉnh ngưỡng và rơ le chịu tải, giúp người dùng chỉ cần đấu dây nguồn và tải là mạch hoạt động ngay, rất tiện lợi và chính xác.
?? Trên mô đun cảm biến nhiệt độ có một <b>biến trở (chiết áp)</b> nhỏ xoay được bằng tua vít. Vai trò của biến trở này là gì?
=> Biến trở dùng để <b>điều chỉnh ngưỡng tác động (độ nhạy)</b> của mô đun cảm biến.
=> Ví dụ: xoay biến trở để đặt ngưỡng $30^\circ\text{C}$ thì khi nhiệt độ phòng vượt $30^\circ\text{C}$ rơ le mới đóng để bật quạt.
### 3. Lỗi hay gặp
x Nhầm lẫn giữa <b>cảm biến</b> (chỉ là linh kiện thu nhận tín hiệu) và <b>mô đun cảm biến</b> (cả bảng mạch tích hợp cảm biến + mạch xử lí + rơ le).
x Cấp ngược cực nguồn một chiều ($\text{VCC}$ và $\text{GND}$) hoặc cấp nhầm điện áp $220\ \text{V}$ vào chân nguồn $12\ \text{V}$ của mô đun làm cháy hỏng mạch ngay lập tức.
### 4. Mẹo nhớ
> Cảm biến: <b>Môi trường (sáng, nóng, ẩm, người) → Tín hiệu điện</b>.
> Mô đun cảm biến = <b>Cảm biến + Mạch chỉnh ngưỡng + Rơ le đóng cắt</b>.

## Bài 16. Mạch điện điều khiển sử dụng mô đun cảm biến
### 1. Lý thuyết trọng tâm
- <b>Nguyên lí hoạt động chung</b> của mạch điện điều khiển sử dụng mô đun cảm biến:
! Môi trường thay đổi (vượt ngưỡng cài đặt) $\to$ Cảm biến phát tín hiệu $\to$ Mạch xử lí kích hoạt rơ le đóng (hoặc ngắt) tiếp điểm $\to$ Phụ tải hoạt động (hoặc ngừng hoạt động).
- <b>Ba mạch ứng dụng tiêu biểu trong SGK Công nghệ 8 KNTT:</b>
- <b>1. Mạch điều khiển chiếu sáng tự động dùng mô đun cảm biến ánh sáng:</b> khi trời tối (ánh sáng giảm dưới ngưỡng), rơ le đóng tiếp điểm $\text{COM} - \text{NO}$ cấp điện làm bóng đèn sáng; khi trời sáng, rơ le ngắt làm bóng đèn tắt.
- <b>2. Mạch điều khiển quạt/cảnh báo nhiệt dùng mô đun cảm biến nhiệt độ:</b> khi nhiệt độ tăng vượt ngưỡng cài đặt, rơ le đóng cấp điện cho quạt làm mát (hoặc chuông báo cháy); khi nhiệt độ giảm xuống dưới ngưỡng, quạt tự tắt.
- <b>3. Mạch điều khiển bơm tưới cây dùng mô đun cảm biến độ ẩm đất:</b> khi đất khô (độ ẩm thấp hơn ngưỡng), rơ le đóng cấp điện cho máy bơm mini tưới nước; khi đất đủ ẩm, rơ le ngắt làm máy bơm dừng.
! <b>Quy trình lắp ráp mạch điện điều khiển sử dụng mô đun cảm biến (5 bước):</b>
- 1. <b>Tìm hiểu sơ đồ nguyên lí:</b> xác định rõ nguồn cấp cho mô đun ($5\ \text{V}$ hay $12\ \text{V}$ DC), nguồn cấp cho phụ tải, các cực $\text{VCC},\ \text{GND},\ \text{COM},\ \text{NO},\ \text{NC}$.
- 2. <b>Chuẩn bị thiết bị, dụng cụ và vật liệu:</b> mô đun cảm biến phù hợp, nguồn điện DC (pin/adapter $12\ \text{V}$), phụ tải (đèn LED/quạt/bơm mini $12\ \text{V}$), dây dẫn, tua vít, kìm tuốt dây, băng keo cách điện.
- 3. <b>Kết nối các bộ phận theo sơ đồ:</b> đấu dây nguồn vào chân $\text{VCC} (+)$ và $\text{GND} (-)$ của mô đun; đấu nối tiếp phụ tải qua cặp tiếp điểm $\text{COM}$ và $\text{NO}$ của rơ le.
- 4. <b>Kiểm tra mạch trước khi cấp điện:</b> rà soát kĩ các mối nối chắc chắn, đúng cực tính ($+$, $-$), không để hở lõi đồng gây chập mạch.
- 5. <b>Cấp điện, thử nghiệm và hiệu chỉnh:</b> bật nguồn, tạo điều kiện môi trường (che sáng, hơ ấm, nhúng ẩm đầu dò), xoay biến trở chỉnh ngưỡng sao cho phụ tải đóng/ngắt đúng yêu cầu.
- <b>Lưu ý an toàn khi thực hành:</b> trong phòng học THCS nên sử dụng <b>nguồn điện áp thấp an toàn ($5\ \text{V}$ hoặc $12\ \text{V}$ DC)</b>; luôn ngắt nguồn khi chỉnh sửa dây nối; tránh để nước văng vào bảng mạch điện tử khi thử cảm biến độ ẩm.
### 2. Ví dụ minh hoạ
?? Vẽ (mô tả) cách đấu nối một mạch đèn LED $12\ \text{V}$ tự động bật khi trời tối sử dụng mô đun cảm biến ánh sáng $12\ \text{V}$ (có các chân $\text{VCC},\ \text{GND},\ \text{COM},\ \text{NO}$).
=> <b>Cấp nguồn cho mô đun:</b> nối cực dương ($+$) nguồn $12\ \text{V}$ vào chân $\text{VCC}$, cực âm ($-$) nguồn $12\ \text{V}$ vào chân $\text{GND}$.
=> <b>Đấu nối phụ tải (đèn LED $12\ \text{V}$):</b> nối cực dương ($+$) nguồn $12\ \text{V}$ vào chân $\text{COM}$ của rơ le; nối chân $\text{NO}$ của rơ le vào cực dương ($+$) đèn LED; nối cực âm ($-$) đèn LED về cực âm ($-$) nguồn $12\ \text{V}$.
=> <b>Hoạt động:</b> khi che tối quang trở, rơ le hút đóng $\text{COM}-\text{NO}$, mạch kín làm đèn LED sáng; khi chiếu sáng vào quang trở, rơ le nhả làm đèn tắt.
?? Sau khi lắp xong mạch đèn tự sáng khi trời tối, bạn Lan thấy trời vẫn còn sáng mà đèn đã bật. Em hãy hướng dẫn bạn Lan cách khắc phục.
=> Nguyên nhân: ngưỡng cài đặt độ nhạy sáng của biến trở trên mô đun đang đặt quá cao (hoặc đấu nhầm sang chân thường đóng $\text{NC}$).
=> Cách khắc phục: trước hết kiểm tra lại xem dây tải đã đấu đúng chân $\text{NO}$ chưa; nếu đúng rồi thì dùng tua vít nhỏ <b>xoay từ từ biến trở chỉnh ngưỡng</b> trên mô đun cho đến khi ở ánh sáng bình thường đèn tắt và khi lấy tay che quang trở đèn bật sáng.
?? Vì sao khi thực hành lắp ráp mạch cảm biến ở trường học, giáo viên luôn yêu cầu dùng nguồn $12\ \text{V}$ DC thay vì nguồn điện lưới $220\ \text{V}$ AC?
=> Vì điện áp $12\ \text{V}$ nằm dưới ngưỡng điện áp an toàn đối với cơ thể người, đảm bảo học sinh không bị nguy hiểm điện giật trong quá trình thao tác, thử nghiệm và hiệu chỉnh mạch.
### 3. Lỗi hay gặp
x Đấu nhầm chân $\text{NO}$ (thường mở) sang chân $\text{NC}$ (thường đóng) khiến phụ tải hoạt động ngược lại (ví dụ trời sáng thì đèn bật, trời tối thì đèn tắt).
x Quên nối dây cấp nguồn vào chân $\text{COM}$ của rơ le (nghĩ rằng chân $\text{NO}$ tự xuất ra điện $12\ \text{V}$). Thực chất tiếp điểm rơ le chỉ là một công tắc cơ khí cách li, cần cấp nguồn vào $\text{COM}$.
x Để hai đầu dây dương và âm chạm nhau gây ngắn mạch làm nóng pin hoặc hỏng nguồn adapter.
### 4. Mẹo nhớ
> Tiếp điểm rơ le giống chiếc <b>công tắc tự động</b>: nối nguồn vào $\text{COM}$, nối tải vào $\text{NO}$ (bình thường tắt, kích hoạt thì bật).
> 5 bước lắp mạch: <b>Đọc sơ đồ → Chuẩn bị → Đấu nối → Kiểm tra nguội → Cấp điện & Chỉnh ngưỡng</b>.

## Bài 17. Ngành nghề trong lĩnh vực kĩ thuật điện
### 1. Lý thuyết trọng tâm
- Lĩnh vực <b>kĩ thuật điện</b> liên quan đến việc sản xuất, truyền tải, phân phối và sử dụng điện năng, cũng như thiết kế, lắp đặt, vận hành và bảo dưỡng các hệ thống, thiết bị điện – điện tử.
! Các nhóm ngành nghề phổ biến trong lĩnh vực kĩ thuật điện gồm: <b>Kĩ sư điện</b>, <b>Kĩ thuật viên kĩ thuật điện</b> và <b>Thợ điện</b>.
| Nhóm ngành nghề | Công việc chủ yếu | Trình độ & phẩm chất yêu cầu |
| <b>Kĩ sư điện</b> | Nghiên cứu, thiết kế hệ thống điện, nhà máy điện, mạng lưới điện, thiết bị điện và hệ thống tự động hóa; chỉ đạo, quản lí kĩ thuật | Đại học trở lên; tư duy phân tích tốt, giỏi Toán – Vật lí – Tin học, sáng tạo, cập nhật công nghệ mới |
| <b>Kĩ thuật viên kĩ thuật điện</b> | Hỗ trợ kĩ sư thiết kế, lập bản vẽ sơ đồ điện; lắp đặt, kiểm tra, thử nghiệm, vận hành và bảo trì hệ thống điện | Cao đẳng hoặc trung cấp; đọc hiểu tốt sơ đồ mạch điện, thành thạo dụng cụ đo kiểm điện, cẩn thận |
| <b>Thợ điện</b> (thợ lắp đặt điện dân dụng/công nghiệp, thợ sửa chữa điện…) | Trực tiếp kéo dây, lắp đặt hệ thống điện tòa nhà, lắp ráp thiết bị điện, kiểm tra và sửa chữa sự cố điện | Đào tạo nghề (sơ cấp/trung cấp nghề); khéo tay, am hiểu thực tế, sức khỏe tốt, kỉ luật an toàn điện nghiêm ngặt |
- <b>Yêu cầu chung đối với người làm nghề kĩ thuật điện:</b>
- Có kiến thức vững về điện học, đọc hiểu sơ đồ nguyên lí và sơ đồ lắp đặt mạch điện.
- <b>Cẩn thận, tỉ mỉ, trung thực và tuyệt đối tuân thủ quy trình an toàn điện</b> (vì sai sót nhỏ có thể gây chập cháy, tai nạn điện).
- Có sức khỏe tốt, không mắc bệnh mù màu (để phân biệt chính xác màu dây pha, dây trung tính, dây nối đất và vạch màu linh kiện), không sợ độ cao (với thợ đường dây).
### 2. Ví dụ minh hoạ
?? Tại sao người làm nghề kĩ thuật điện không được mắc chứng <b>mù màu</b>?
=> Trong kĩ thuật điện, màu sắc vỏ dây dẫn được quy ước chặt chẽ để phân biệt dây pha (thường đỏ, vàng, xanh dương/nâu), dây trung tính (đen/xanh dương nhạt), dây nối đất (vàng sọc xanh lá); ngoài ra linh kiện điện tử (điện trở) cũng đọc giá trị theo vòng màu.
=> Nếu không phân biệt được màu sắc sẽ rất dễ đấu nhầm dây gây chập mạch hoặc tai nạn điện nguy hiểm.
?? Phân biệt công việc của <b>Kĩ sư điện</b> và <b>Thợ điện</b> khi xây dựng một khu chung cư mới.
=> <b>Kĩ sư điện:</b> tính toán phụ tải toàn tòa nhà, thiết kế sơ đồ cấp điện, hệ thống chống sét, nối đất và giám sát tuân thủ tiêu chuẩn kĩ thuật.
=> <b>Thợ điện:</b> căn cứ theo bản vẽ thiết kế để trực tiếp thi công đục tường, luồn ống, kéo dây, lắp đặt tủ điện, công tắc, ổ cắm, đèn chiếu sáng và kiểm tra thông mạch.
?? Em có đam mê lắp ráp mạch điện thông minh, thích khám phá cách hoạt động của đồ dùng điện trong nhà và học khá môn Vật lí. Nếu muốn theo lĩnh vực kĩ thuật điện, em nên rèn luyện những kĩ năng nào ngay từ bậc THCS?
=> Học chắc kiến thức Vật lí (phần Điện học), Toán học, Công nghệ và Tin học.
=> Rèn luyện tính cẩn thận, thực hành lắp ráp các mạch điện đơn giản dùng nguồn điện áp thấp an toàn ($5\ \text{V} - 12\ \text{V}$), và hình thành thói quen tuân thủ nghiêm ngặt quy tắc an toàn điện.
### 3. Lỗi hay gặp
x Cho rằng thợ điện chỉ cần biết nối dây mà không cần đọc bản vẽ. Thực tế thợ điện chuyên nghiệp phải đọc hiểu thành thạo sơ đồ điện và nắm vững tiêu chuẩn an toàn.
x Đánh đồng mọi công việc ngành điện đều giống nhau mà không phân biệt vai trò của Kĩ sư, Kĩ thuật viên và Thợ điện.
### 4. Mẹo nhớ
> Ba vị trí ngành điện: <b>Kĩ sư</b> (thiết kế, quản lí) – <b>Kĩ thuật viên</b> (hỗ trợ, kiểm tra, vận hành) – <b>Thợ điện</b> (trực tiếp thi công, sửa chữa).
> Phẩm chất số 1 của nghề điện: <b>Cẩn thận + Tuân thủ an toàn điện tuyệt đối</b>.

# Chương V. Thiết kế kĩ thuật

## Bài 18. Giới thiệu về thiết kế kĩ thuật
### 1. Lý thuyết trọng tâm
- <b>Thiết kế kĩ thuật</b> là hoạt động sáng tạo của con người nhằm tạo ra các sản phẩm, công trình, thiết bị hoặc hệ thống kĩ thuật mới (hoặc cải tiến sản phẩm hiện có) để giải quyết một vấn đề cụ thể, đáp ứng nhu cầu ngày càng cao của đời sống và sản xuất.
! <b>Vai trò của thiết kế kĩ thuật:</b>
- <b>Phát triển sản phẩm mới:</b> biến ý tưởng sáng tạo và thành tựu khoa học thành sản phẩm thực tế hữu ích (điện thoại thông minh, xe điện, nhà thông minh, máy móc tự động…).
- <b>Phát triển công nghệ và nâng cao chất lượng cuộc sống:</b> cải tiến sản phẩm cũ trở nên tiện lợi hơn, an toàn hơn, thẩm mĩ hơn, tiết kiệm năng lượng và thân thiện với môi trường hơn.
- <b>Thúc đẩy phát triển kinh tế – xã hội:</b> tạo ra giá trị kinh tế cao, nâng cao năng lực cạnh tranh của doanh nghiệp và quốc gia.
- <b>Một số ngành nghề chính liên quan đến thiết kế kĩ thuật:</b>
| Ngành nghề | Đặc điểm công việc chính | Yêu cầu chủ yếu |
| <b>Kiến trúc sư</b> | Thiết kế công trình xây dựng (nhà ở, trường học, bệnh viện, cầu đường, quy hoạch đô thị…) đảm bảo công năng, bền vững và thẩm mĩ | Tư duy không gian, óc thẩm mĩ, am hiểu vật liệu và kết cấu xây dựng |
| <b>Kĩ sư thiết kế kĩ thuật</b> (cơ khí, điện, điện tử, ô tô, phần mềm…) | Tính toán, thiết kế cấu tạo, nguyên lí hoạt động của máy móc, thiết bị, mạch điện, hệ thống kĩ thuật | Nền tảng vững về Toán – Khoa học tự nhiên – Công nghệ, sử dụng thành thạo phần mềm thiết kế CAD |
| <b>Nhà thiết kế sản phẩm / Thiết kế công nghiệp</b> | Thiết kế kiểu dáng, màu sắc, chất liệu, trải nghiệm người dùng (công thái học) cho các sản phẩm tiêu dùng (đồ gia dụng, nội thất, xe cộ, bao bì…) | Sáng tạo, nhạy bén thẩm mĩ, thấu hiểu nhu cầu và tâm lí người sử dụng |
### 2. Ví dụ minh hoạ
?? Hãy lấy một ví dụ về sự thay đổi của một đồ dùng quen thuộc (như chiếc điện thoại hoặc chiếc quạt điện) qua thời gian để minh họa vai trò của thiết kế kĩ thuật.
=> <b>Ví dụ chiếc điện thoại:</b> từ điện thoại bàn cồng kềnh có dây chỉ nghe gọi → điện thoại di động phím bấm nhỏ gọn nhắn tin được → điện thoại thông minh (smartphone) màn hình cảm ứng mỏng nhẹ, chụp ảnh, kết nối Internet, hỗ trợ học tập và làm việc.
=> Qua mỗi giai đoạn, thiết kế kĩ thuật đã cải tiến cả <b>tính năng, kiểu dáng, vật liệu và trải nghiệm người dùng</b>, giúp cuộc sống tiện lợi hơn rất nhiều.
?? Khi thiết kế một chiếc <b>bàn học sinh</b> đạt chuẩn, cần có sự đóng góp của những góc nhìn thiết kế nào?
=> <b>Thiết kế kĩ thuật (kết cấu):</b> tính toán độ bền khung bàn, khả năng chịu lực, cơ cấu nâng hạ chiều cao an toàn.
=> <b>Thiết kế sản phẩm (công thái học và thẩm mĩ):</b> thiết kế chiều cao phù hợp vóc dáng học sinh (chống gù lưng, cận thị), bo tròn góc bàn tránh va đập, chọn màu sắc hài hòa, dễ lau chùi.
?? Hãy phân biệt nhiệm vụ chính của <b>Kiến trúc sư</b> và <b>Kĩ sư thiết kế cơ khí</b>.
=> <b>Kiến trúc sư:</b> tập trung thiết kế không gian, hình khối, công năng và thẩm mĩ của các <b>công trình xây dựng</b> (nhà ở, tòa nhà, công viên…).
=> <b>Kĩ sư thiết kế cơ khí:</b> tập trung tính toán, thiết kế cấu tạo, nguyên lí vận hành của các <b>máy móc, chi tiết cơ khí, phương tiện giao thông</b>.
### 3. Lỗi hay gặp
x Nghĩ rằng thiết kế kĩ thuật chỉ là "vẽ cho đẹp". Thực tế thiết kế kĩ thuật phải cân bằng đồng thời nhiều yếu tố: <b>công năng, độ bền an toàn, tính khả thi khi chế tạo, giá thành hợp lí và thẩm mĩ</b>.
x Cho rằng thiết kế kĩ thuật chỉ dành cho các kĩ sư lớn tuổi hay nhà phát minh. Học sinh THCS hoàn toàn có thể thực hành thiết kế kĩ thuật ở quy mô gần gũi (như giá sách, hệ thống tưới cây mini, thùng rác phân loại…).
### 4. Mẹo nhớ
> Thiết kế kĩ thuật = <b>Giải quyết vấn đề thực tiễn bằng giải pháp sáng tạo</b>.
> 3 nghề thiết kế tiêu biểu: <b>Kiến trúc sư</b> (công trình) – <b>Kĩ sư thiết kế</b> (máy móc, hệ thống) – <b>Nhà thiết kế sản phẩm</b> (kiểu dáng, trải nghiệm).

## Bài 19. Các bước cơ bản trong thiết kế kĩ thuật
### 1. Lý thuyết trọng tâm
- Để tạo ra một sản phẩm kĩ thuật đáp ứng đúng yêu cầu và hạn chế sai sót, người thiết kế cần thực hiện theo một quy trình khoa học, logic.
! <b>Quy trình thiết kế kĩ thuật gồm 5 bước cơ bản (SGK Công nghệ 8 KNTT):</b>
| Thứ tự | Tên bước | Nội dung thực hiện chính |
| <b>Bước 1</b> | <b>Xác định vấn đề, xây dựng tiêu chí</b> | Phát hiện nhu cầu/vấn đề cần giải quyết trong thực tiễn; đặt ra các tiêu chí cụ thể cho sản phẩm (công dụng, kích thước, vật liệu, chi phí, độ an toàn…) |
| <b>Bước 2</b> | <b>Tìm hiểu tổng quan, đề xuất giải pháp</b> | Thu thập thông tin, khảo sát các sản phẩm tương tự đã có; suy nghĩ, đề xuất nhiều ý tưởng/phương án thiết kế khả thi và chọn phương án tối ưu |
| <b>Bước 3</b> | <b>Xây dựng nguyên mẫu</b> | Phác thảo bản vẽ thiết kế và chế tạo sản phẩm mẫu (nguyên mẫu) theo phương án đã chọn để hiện thực hóa ý tưởng |
| <b>Bước 4</b> | <b>Thử nghiệm, đánh giá</b> | Cho nguyên mẫu hoạt động thử trong điều kiện thực tế, đối chiếu với các tiêu chí ở Bước 1; phát hiện lỗi để điều chỉnh, cải tiến |
| <b>Bước 5</b> | <b>Lập hồ sơ kĩ thuật</b> | Hoàn thiện bộ tài liệu kĩ thuật (bản vẽ kĩ thuật, thuyết minh cấu tạo – nguyên lí, danh mục vật liệu, hướng dẫn sử dụng) phục vụ sản xuất hoặc bàn giao |
- <b>Lưu ý quan trọng về tính lặp (vòng phản hồi):</b> quá trình thiết kế kĩ thuật không chỉ đi một chiều. Ở <b>Bước 4 (Thử nghiệm, đánh giá)</b>, nếu nguyên mẫu chưa đạt tiêu chí đặt ra, người thiết kế phải <b>quay lại Bước 2 hoặc Bước 3</b> để chỉnh sửa giải pháp và cải tiến nguyên mẫu cho đến khi đạt yêu cầu rồi mới chuyển sang Bước 5.
- <b>Bước 2 (Tìm hiểu tổng quan, đề xuất giải pháp)</b> là bước thể hiện rõ nhất <b>tính mới và tính sáng tạo</b> của người thiết kế.
### 2. Ví dụ minh hoạ
?? Hãy sắp xếp các công việc sau khi thiết kế một chiếc <b>giá đỡ điện thoại học trực tuyến</b> vào đúng 5 bước của quy trình thiết kế kĩ thuật: (a) Đặt điện thoại lên giá thử xem có bị nghiêng đổ không; (b) Vẽ bản vẽ hoàn chỉnh và ghi hướng dẫn lắp ráp; (c) Xác định nhu cầu cần giá đỡ chắc chắn, chỉnh được góc nghiêng, giá rẻ; (d) Tham khảo các mẫu giá đỡ trên mạng và phác thảo 3 ý tưởng mới; (e) Cắt ghép bìa cứng/gỗ tạo chiếc giá đỡ mẫu đầu tiên.
=> <b>Bước 1 (Xác định vấn đề, xây dựng tiêu chí):</b> (c) Xác định nhu cầu cần giá đỡ chắc chắn, chỉnh được góc nghiêng, giá rẻ.
=> <b>Bước 2 (Tìm hiểu tổng quan, đề xuất giải pháp):</b> (d) Tham khảo các mẫu trên mạng và phác thảo 3 ý tưởng mới.
=> <b>Bước 3 (Xây dựng nguyên mẫu):</b> (e) Cắt ghép bìa cứng/gỗ tạo chiếc giá đỡ mẫu đầu tiên.
=> <b>Bước 4 (Thử nghiệm, đánh giá):</b> (a) Đặt điện thoại lên giá thử xem có bị nghiêng đổ không.
=> <b>Bước 5 (Lập hồ sơ kĩ thuật):</b> (b) Vẽ bản vẽ hoàn chỉnh và ghi hướng dẫn lắp ráp.
?? Vì sao trong thiết kế kĩ thuật ta phải <b>xây dựng nguyên mẫu và thử nghiệm</b> (Bước 3 và 4) trước khi lập hồ sơ kĩ thuật đưa vào sản xuất hàng loạt (Bước 5)?
=> Bản vẽ trên giấy có thể bỏ sót những lỗi thực tế về độ cứng vững, tính tiện dụng, ma sát, sự ăn khớp hay độ an toàn.
=> Thử nghiệm nguyên mẫu giúp phát hiện sớm khuyết điểm và sửa chữa kịp thời với chi phí thấp, tránh thiệt hại lớn khi sản xuất hàng loạt.
?? Ở Bước 1 khi thiết kế một chiếc <b>đèn học chống cận</b>, em hãy đề xuất 4 tiêu chí cụ thể mà sản phẩm cần đạt được.
=> 1. Ánh sáng trắng ấm dịu mắt, không nhấp nháy, chiếu sáng đều mặt bàn.
=> 2. Thân đèn điều chỉnh linh hoạt chiều cao và góc chiếu; đế đèn vững chắc không dễ đổ.
=> 3. An toàn điện (dùng nguồn chuyển đổi điện áp thấp hoặc cách điện kín), ít tỏa nhiệt.
=> 4. Kiểu dáng gọn đẹp, tiết kiệm điện (bóng LED), giá thành phù hợp học sinh.
### 3. Lỗi hay gặp
x Nhảy thẳng từ Bước 1 sang chế tạo sản phẩm mà bỏ qua Bước 2 (không khảo sát sản phẩm có sẵn, không so sánh nhiều phương án nên dễ chọn phương án kém tối ưu).
x Coi quy trình 5 bước là một đường thẳng không bao giờ quay lại: khi thử nghiệm phát hiện lỗi lại bỏ qua mà không quay về Bước 2/Bước 3 để cải tiến.
### 4. Mẹo nhớ
> 5 bước thiết kế kĩ thuật: <b>1. Vấn đề & Tiêu chí → 2. Tìm hiểu & Giải pháp → 3. Nguyên mẫu → 4. Thử nghiệm & Đánh giá → 5. Hồ sơ kĩ thuật</b>.
> Thử nghiệm chưa đạt → <b>quay lại cải tiến</b> ngay!

## Bài 20. Dự án: Thiết kế hệ thống tưới cây tự động
### 1. Lý thuyết trọng tâm
- <b>Mục tiêu dự án:</b> vận dụng kiến thức về mạch điện điều khiển dùng mô đun cảm biến (Chương IV) và quy trình thiết kế kĩ thuật 5 bước (Chương V) để thiết kế, chế tạo và thử nghiệm một <b>hệ thống tưới cây tự động</b> quy mô nhỏ (cho chậu cây cảnh hoặc vườn rau mini).
! <b>Triển khai dự án theo đúng 5 bước thiết kế kĩ thuật:</b>
- <b>Bước 1 – Xác định vấn đề và xây dựng tiêu chí:</b>
  - Vấn đề: khi đi học, đi làm hoặc vắng nhà nhiều ngày, cây trồng trong chậu dễ bị khô héo do quên tưới nước hoặc tưới quá nhiều gây úng rễ.
  - Tiêu chí sản phẩm: tự động bơm nước khi đất khô và tự ngắt khi đất đủ ẩm; an toàn điện (dùng nguồn $5\ \text{V}$ hoặc $12\ \text{V}$ DC); gọn nhẹ, dễ lắp đặt, tiết kiệm nước và chi phí hợp lí.
- <b>Bước 2 – Tìm hiểu tổng quan và đề xuất giải pháp:</b>
  - Tham khảo các kiểu tưới tự động (tưới hẹn giờ, tưới nhỏ giọt, tưới theo cảm biến độ ẩm đất).
  - Chọn giải pháp tối ưu: <b>hệ thống tưới tự động dùng mô đun cảm biến độ ẩm đất</b> điều khiển máy bơm mini $12\ \text{V}$ DC (chỉ tưới khi đất thực sự khô, tiết kiệm nước hơn kiểu hẹn giờ).
- <b>Bước 3 – Xây dựng nguyên mẫu:</b>
  - <b>Chuẩn bị linh kiện:</b> nguồn $12\ \text{V}$ DC, mô đun cảm biến độ ẩm đất $12\ \text{V}$ (kèm đầu dò cắm đất), máy bơm chìm mini $12\ \text{V}$, ống dẫn nước mềm, bình chứa nước, hộp nhựa bảo vệ mạch, dây dẫn, băng keo cách điện.
  - <b>Lắp ráp:</b> đấu nối mạch điện (nguồn cấp vào $\text{VCC}/\text{GND}$; máy bơm đấu nối tiếp qua tiếp điểm $\text{COM}-\text{NO}$ của rơ le), đặt bảng mạch vào hộp nhựa khô ráo tránh nước, lắp ống dẫn nước từ bơm đến gốc cây, cắm đầu dò cảm biến vào đất trong chậu cây.
- <b>Bước 4 – Thử nghiệm và đánh giá:</b>
  - Thử với đất khô: kiểm tra xem máy bơm có tự chạy và đưa nước đều vào gốc cây không.
  - Thử khi đất đã ẩm: xoay biến trở chỉnh ngưỡng trên mô đun sao cho máy bơm tự ngắt đúng lúc đất đủ ẩm (không để nước tràn chậu).
  - Kiểm tra rò rỉ nước, độ chắc chắn các mối nối điện và điều chỉnh lại vị trí đầu dò nếu cần.
- <b>Bước 5 – Lập hồ sơ kĩ thuật và báo cáo dự án:</b>
  - Hoàn thiện hồ sơ gồm: sơ đồ mạch điện và sơ đồ bố trí hệ thống, bảng danh mục vật tư – chi phí, hướng dẫn lắp đặt – vận hành – bảo dưỡng, kết quả thử nghiệm và đánh giá sản phẩm.
### 2. Ví dụ minh hoạ
?? So sánh giải pháp tưới cây tự động dùng <b>bộ hẹn giờ</b> và giải pháp dùng <b>mô đun cảm biến độ ẩm đất</b>. Tại sao giải pháp cảm biến độ ẩm đất thường hiệu quả và tiết kiệm nước hơn?
=> <b>Bộ hẹn giờ:</b> chỉ bật bơm cố định theo giờ đặt trước (ví dụ 7 giờ sáng hằng ngày), bất kể hôm đó trời mưa đất đã ướt hay trời nắng gắt đất khô nhanh.
=> <b>Mô đun cảm biến độ ẩm đất:</b> đo trực tiếp độ ẩm thực tế của đất, chỉ bơm khi đất khô dưới ngưỡng và lập tức dừng khi đất đủ ẩm → <b>tiết kiệm nước, tránh ngập úng rễ</b> và phù hợp với thời tiết thay đổi.
?? Khi lắp đặt nguyên mẫu hệ thống tưới cây tự động, vì sao phải đặt <b>bảng mạch mô đun cảm biến và bộ nguồn</b> trong hộp nhựa kín đặt ở vị trí cao ráo, cách xa vòi tưới?
=> Nước dẫn điện và gây oxi hóa linh kiện điện tử. Nếu nước bắn vào bảng mạch hoặc bộ nguồn sẽ gây chập mạch, hư hỏng mô đun cảm biến, gỉ sét mối nối và mất an toàn điện.
=> Chỉ phần <b>đầu dò cảm biến</b> (đã được thiết kế chống ẩm phần tiếp xúc) cắm vào đất và <b>máy bơm chìm</b> đặt trong bình nước.
?? Trong quá trình thử nghiệm, thấy đất đã ướt sũng mà máy bơm vẫn chưa tự ngắt. Hãy nêu 2 nguyên nhân có thể xảy ra và cách khắc phục.
=> <b>Nguyên nhân 1:</b> Đầu dò cảm biến cắm quá xa vị trí nước tưới chảy xuống nên chỗ cắm đầu dò vẫn còn khô. → <i>Khắc phục:</i> dời đầu dò lại gần vùng gốc cây được tưới nước.
=> <b>Nguyên nhân 2:</b> Biến trở chỉnh ngưỡng độ ẩm trên mô đun đặt quá cao (hoặc đấu nhầm tiếp điểm $\text{NC}$). → <i>Khắc phục:</i> kiểm tra đúng chân $\text{NO}$, sau đó dùng tua vít xoay từ từ biến trở chỉnh ngưỡng cho đến khi đèn báo rơ le tắt và bơm ngừng chạy ở độ ẩm mong muốn.
### 3. Lỗi hay gặp
x Đặt đầu bơm chìm hoạt động khi bình chứa đã cạn nước (chạy khô dễ làm cháy mô tơ máy bơm mini).
x Cắm ngập toàn bộ bảng mạch điện tử của cảm biến xuống đất thay vì chỉ cắm phần thanh dò kim loại.
x Không chống thấm cho các mối nối dây điện gần bình nước.
### 4. Mẹo nhớ
> Hệ thống tưới tự động = <b>Nguồn 12 V DC + Mô đun cảm biến độ ẩm đất + Bơm mini 12 V + Ống dẫn & Bình nước</b>.
> Thử nghiệm thành công: <b>Đất khô → Bơm chạy; Đất đủ ẩm → Bơm tự ngắt; Mạch khô ráo an toàn</b>.
`});

(window.QUICK_SRC = window.QUICK_SRC || []).push({ text: String.raw`
@ 8 | Công nghệ | 🛠️

## Tiêu chuẩn bản vẽ kĩ thuật
- Khổ giấy (TCVN) :: A0 ($1189 \times 841\ \text{mm}$), A1, A2, A3, A4 ($297 \times 210\ \text{mm}$); $1\text{ A0} = 16\text{ A4}$
- Tỉ lệ :: Hình vẽ : Vật thật — Nguyên hình $1:1$, thu nhỏ $1:2,\ 1:5\ldots$, phóng to $2:1,\ 5:1\ldots$
- Nét vẽ :: Liền đậm (cạnh thấy), đứt mảnh (cạnh khuất), gạch dài chấm mảnh (đường tâm), liền mảnh (gióng & kích thước)
- Ghi kích thước :: Luôn ghi kích thước thực, đơn vị $\text{mm}$ (không ghi chữ mm); $\varnothing$ đường kính, $R$ bán kính
> Tỉ lệ đổi thì hình vẽ đổi, nhưng chữ số kích thước KHÔNG ĐỔI.

## Hình chiếu vuông góc & Các loại bản vẽ
- Vị trí 3 hình chiếu (góc thứ nhất) :: Đứng (trên trái), Bằng (dưới Đứng), Cạnh (phải Đứng)
- Quy tắc gióng :: Đứng–Bằng chung dài; Đứng–Cạnh chung cao; Bằng–Cạnh chung rộng
- Đọc bản vẽ chi tiết (4 bước) :: Khung tên → Hình biểu diễn → Kích thước → Yêu cầu kĩ thuật
- Đọc bản vẽ lắp (5 bước) :: Khung tên → Bảng kê → Hình biểu diễn → Kích thước → Phân tích & Tổng hợp
- Bản vẽ nhà :: Mặt bằng (cắt ngang, quan trọng nhất), Mặt đứng (dáng ngoài), Mặt cắt (chiều cao)
> Bản vẽ lắp luôn có Bảng kê; mũi tên cầu thang trên mặt bằng luôn chỉ hướng đi lên.

## Vật liệu cơ khí
- Kim loại đen :: Thép ($\text{C} \le 2{,}14\%$, cứng, bền, dẻo) và Gang ($\text{C} > 2{,}14\%$, cứng, giòn, dễ đúc)
- Kim loại màu :: Đồng & hợp kim (dẫn điện, nhiệt tốt); Nhôm & hợp kim (nhẹ, chống gỉ tốt)
- Phi kim loại :: Chất dẻo nhiệt (nóng chảy, tái chế được), Chất dẻo nhiệt rắn (chịu nhiệt, cách điện, không tái chế), Cao su (đàn hồi, giảm chấn)
- 4 nhóm tính chất :: Cơ tính (cứng, dẻo, bền) – Vật lí – Hóa học – Công nghệ
> Mốc phân biệt Thép và Gang là $2{,}14\%$ carbon.

## Truyền và biến đổi chuyển động
! Truyền động đai: $i = \dfrac{n_1}{n_2} = \dfrac{D_2}{D_1} \qquad$ Bánh răng & Xích: $i = \dfrac{n_1}{n_2} = \dfrac{Z_2}{Z_1}$
- Ý nghĩa tỉ số truyền :: $i > 1$ giảm tốc ($n_2 < n_1$); $i < 1$ tăng tốc ($n_2 > n_1$); $i = 1$ giữ nguyên tốc độ
- Chiều quay :: Đai mắc thẳng & Xích quay cùng chiều; Bánh răng ăn khớp ngoài & Đai mắc chéo quay ngược chiều
- Biến đổi chuyển động :: Tay quay – con trượt (quay $\leftrightarrow$ tịnh tiến); Tay quay – thanh lắc (quay $\leftrightarrow$ lắc)
> Bánh lớn quay chậm, bánh nhỏ quay nhanh: $n_1 D_1 = n_2 D_2$ và $n_1 Z_1 = n_2 Z_2$.

## Gia công cơ khí bằng tay
- 4 phương pháp cơ bản :: Đo & vạch dấu – Cưa kim loại – Đục kim loại – Dũa kim loại
- Kĩ thuật cưa & dũa :: Lắp răng cưa hướng về phía trước; đẩy tới ấn lực, kéo về thả lỏng
- Kĩ thuật đục :: Góc nghiêng đục $30^\circ\text{–}35^\circ$, mắt nhìn vào lưỡi đục, dựng lưới chắn phoi
- An toàn nguội :: Kẹp chặt phôi trên ê tô, đeo kính bảo hộ, dùng chổi quét phoi (không thổi, không dùng tay trần)
> Cưa chừa lượng dư ($0{,}5\text{–}1\ \text{mm}$) rồi dũa đúng kích thước và làm tù cạnh sắc.

## An toàn điện & Sơ cứu điện giật
- 3 nguyên nhân tai nạn điện :: Chạm trực tiếp vật mang điện; Chạm gián tiếp thiết bị rò vỏ; Vi phạm khoảng cách lưới cao áp
- Sửa chữa điện an toàn :: 1. Cắt nguồn & treo biển báo → 2. Kiểm tra bằng bút thử điện → 3. Dùng dụng cụ cách điện
- 4 bước sơ cứu điện giật :: 1. Tách nạn nhân khỏi nguồn điện (dùng vật cách điện khô) → 2. Kiểm tra ý thức, thở, mạch → 3. Sơ cứu (30 ép tim : 2 thổi ngạt) → 4. Gọi 115 đưa đi y tế
! Không chạm tay trần vào nạn nhân khi chưa tách khỏi nguồn điện!
> An toàn cho người cứu trước, rồi mới cứu nạn nhân.

## Mạch điện & Mô đun cảm biến
- 4 bộ phận mạch điện :: Nguồn điện – Thiết bị đóng cắt & bảo vệ – Dây dẫn – Phụ tải
- 3 khối mạch điều khiển :: Nguồn điện → Khối điều khiển → Phụ tải
- Cảm biến thông dụng :: Ánh sáng (LDR), Nhiệt độ, Độ ẩm đất, Hồng ngoại/chuyển động (PIR)
- Mô đun cảm biến :: Đầu dò cảm biến + Mạch xử lí & biến trở chỉnh ngưỡng + Rơ le đóng cắt ($\text{COM},\ \text{NO},\ \text{NC}$)
- Lắp mạch thực hành :: Dùng nguồn an toàn $5\ \text{V}$ hoặc $12\ \text{V}$ DC; nối nguồn vào $\text{VCC}/\text{GND}$, đấu tải nối tiếp qua $\text{COM}-\text{NO}$
> Rơ le như công tắc tự động: $\text{NO}$ (thường mở) đóng lại khi cảm biến kích hoạt.

## Quy trình thiết kế kĩ thuật
! 5 bước thiết kế kĩ thuật: 1. Xác định vấn đề, xây dựng tiêu chí → 2. Tìm hiểu tổng quan, đề xuất giải pháp → 3. Xây dựng nguyên mẫu → 4. Thử nghiệm, đánh giá → 5. Lập hồ sơ kĩ thuật
- Bước sáng tạo nhất :: Bước 2 (đề xuất nhiều ý tưởng, giải pháp mới tối ưu)
- Tính lặp của quy trình :: Thử nghiệm ở Bước 4 chưa đạt tiêu chí → quay lại Bước 2 hoặc Bước 3 để cải tiến
- Nghề thiết kế tiêu biểu :: Kiến trúc sư, Kĩ sư thiết kế kĩ thuật, Nhà thiết kế sản phẩm
> Luôn thử nghiệm nguyên mẫu đạt yêu cầu rồi mới lập hồ sơ kĩ thuật hoàn chỉnh.
`});
