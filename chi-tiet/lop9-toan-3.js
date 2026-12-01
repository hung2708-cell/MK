(window.DETAIL_SRC = window.DETAIL_SRC || []).push({
  key: '9|Toán',
  order: 3,
  text: String.raw`
# Chương VII. Tần số và tần số tương đối
## Bài 22. Bảng tần số và biểu đồ tần số
### 1. Lý thuyết trọng tâm
- <b>Mẫu dữ liệu</b> (mẫu số liệu) là tập hợp các dữ liệu thu thập được từ một cuộc điều tra, khảo sát hay thí nghiệm. Số phần tử của mẫu dữ liệu gọi là <b>cỡ mẫu</b>, kí hiệu $N$.
- <b>Tần số</b> của một giá trị là số lần xuất hiện của giá trị đó trong mẫu dữ liệu.
! Nếu mẫu dữ liệu cỡ $N$ gồm $k$ giá trị khác nhau $x_1, x_2, \ldots, x_k$ với các tần số tương ứng là $m_1, m_2, \ldots, m_k$ thì: $m_1 + m_2 + \ldots + m_k = N$.
- <b>Bảng tần số</b> là bảng thống kê gồm hai dòng (hoặc hai cột): một dòng ghi các giá trị khác nhau của mẫu dữ liệu, dòng còn lại ghi tần số tương ứng của mỗi giá trị đó. Bảng tần số giúp tóm tắt gọn mẫu dữ liệu và dễ nhận ra giá trị xuất hiện nhiều nhất, ít nhất.
- <b>Biểu đồ tần số</b> là biểu đồ biểu diễn trực quan bảng tần số, thường gặp hai dạng:
| Dạng biểu đồ | Cách vẽ | Phù hợp khi |
| Biểu đồ cột | Trục ngang ghi các giá trị, trục đứng ghi tần số; mỗi giá trị vẽ một cột chữ nhật có chiều cao bằng tần số, các cột có độ rộng bằng nhau | Dữ liệu định tính hoặc dữ liệu số rời rạc |
| Biểu đồ đoạn thẳng | Trục ngang ghi các giá trị số, trục đứng ghi tần số; chấm các điểm $(x_i; m_i)$ rồi nối liên tiếp các điểm bằng các đoạn thẳng | Dữ liệu là số, muốn quan sát xu hướng tăng giảm của tần số |
- Các bước lập bảng tần số: (1) Xác định các giá trị khác nhau (sắp xếp tăng dần nếu là số); (2) Đếm số lần xuất hiện của từng giá trị; (3) Kiểm tra tổng các tần số có đúng bằng cỡ mẫu $N$ không.
### 2. Ví dụ minh hoạ
?? Điểm kiểm tra 15 phút môn Toán của 20 học sinh lớp 9A được ghi lại như sau: $7;\ 8;\ 6;\ 9;\ 8;\ 7;\ 10;\ 8;\ 6;\ 7;\ 8;\ 9;\ 7;\ 8;\ 5;\ 7;\ 8;\ 9;\ 6;\ 8$. Lập bảng tần số cho mẫu số liệu này và tìm cỡ mẫu $N$.
=> Các giá trị điểm khác nhau theo thứ tự tăng dần là: $5;\ 6;\ 7;\ 8;\ 9;\ 10$.
=> Đếm số lần xuất hiện của từng điểm: điểm 5 xuất hiện 1 lần; điểm 6 xuất hiện 3 lần; điểm 7 xuất hiện 5 lần; điểm 8 xuất hiện 7 lần; điểm 9 xuất hiện 3 lần; điểm 10 xuất hiện 1 lần.
=> Bảng tần số: giá trị $(5;\ 6;\ 7;\ 8;\ 9;\ 10)$ tương ứng với tần số $(1;\ 3;\ 5;\ 7;\ 3;\ 1)$.
=> Kiểm tra cỡ mẫu: $N = 1 + 3 + 5 + 7 + 3 + 1 = 20$ (đúng bằng 20 học sinh).
?? Khảo sát phương tiện đến trường của 40 học sinh lớp 9B thu được bảng tần số: Đi bộ (12), Xe đạp (16), Xe buýt (8), Bố mẹ đưa đón ($x$). Tìm $x$ và cho biết phương tiện nào phổ biến nhất.
=> Tổng các tần số bằng cỡ mẫu $N = 40$, nên $12 + 16 + 8 + x = 40$.
=> $36 + x = 40 \Rightarrow x = 40 - 36 = 4$.
=> Vậy có 4 học sinh được bố mẹ đưa đón.
=> Tần số lớn nhất là 16 (ứng với Xe đạp), nên xe đạp là phương tiện phổ biến nhất.
?? Từ bảng tần số điểm kiểm tra ở Ví dụ 1, tính số học sinh đạt điểm giỏi (từ 8 trở lên) và điểm trung bình của lớp 9A.
=> Số học sinh đạt điểm từ 8 trở lên là tổng tần số của các điểm 8, 9, 10: $7 + 3 + 1 = 11$ (học sinh).
=> Tổng số điểm của cả 20 học sinh là: $5\cdot 1 + 6\cdot 3 + 7\cdot 5 + 8\cdot 7 + 9\cdot 3 + 10\cdot 1 = 5 + 18 + 35 + 56 + 27 + 10 = 151$.
=> Điểm trung bình của lớp 9A là: $\overline{x} = \dfrac{151}{20} = 7{,}55$.
?? Một biểu đồ đoạn thẳng biểu diễn số sách mỗi học sinh tổ 1 đọc trong tháng có các đỉnh $(1; 2),\ (2; 4),\ (3; 5),\ (4; 1)$ (hoành độ là số quyển sách, tung độ là số học sinh). Hỏi tổ 1 có bao nhiêu học sinh và tổng số sách cả tổ đã đọc là bao nhiêu?
=> Số học sinh tổ 1 là tổng các tung độ (tần số): $N = 2 + 4 + 5 + 1 = 12$ (học sinh).
=> Tổng số sách cả tổ đã đọc là: $1\cdot 2 + 2\cdot 4 + 3\cdot 5 + 4\cdot 1 = 2 + 8 + 15 + 4 = 29$ (quyển).
### 3. Lỗi hay gặp
x Đếm sót hoặc đếm trùng phần tử khi lập bảng tần số rồi không cộng kiểm tra lại tổng tần số với cỡ mẫu $N$.
x Nhầm lẫn giữa <b>giá trị</b> (trục ngang) và <b>tần số</b> (trục đứng) khi đọc biểu đồ cột hoặc biểu đồ đoạn thẳng.
x Vẽ biểu đồ đoạn thẳng cho dữ liệu định tính (như màu sắc, loại phương tiện) – biểu đồ đoạn thẳng chỉ dùng khi các giá trị trên trục ngang là số có thứ tự.
### 4. Mẹo nhớ
> Luôn kiểm tra chốt: $\text{Tổng tần số} = N$. Khớp $N$ mới yên tâm làm tiếp!
> Biểu đồ tần số: trục ngang là <b>giá trị</b>, trục đứng là <b>tần số</b> (độ cao = số lần xuất hiện).

## Bài 23. Bảng tần số tương đối và biểu đồ tần số tương đối
### 1. Lý thuyết trọng tâm
- <b>Tần số tương đối</b> của một giá trị $x$ trong mẫu dữ liệu cỡ $N$ là tỉ số giữa tần số $m$ của giá trị đó và cỡ mẫu $N$, thường được viết dưới dạng phần trăm.
! $f = \dfrac{m}{N} \cdot 100\%$
- Từ công thức trên, ta suy ra cách tính ngược lại:
! $m = N \cdot f\qquad \text{và}\qquad N = \dfrac{m}{f}$ (với $f$ viết dưới dạng số thập phân hoặc phân số).
! Tổng các tần số tương đối của tất cả các giá trị trong một mẫu dữ liệu luôn bằng $100\%$ (hay bằng $1$): $f_1 + f_2 + \ldots + f_k = 100\%$.
- <b>Bảng tần số tương đối</b> biểu diễn các giá trị khác nhau kèm theo tần số tương đối của từng giá trị. Bảng tần số tương đối giúp so sánh cơ cấu, tỉ lệ giữa hai mẫu dữ liệu có cỡ mẫu $N$ khác nhau.
- <b>Biểu đồ tần số tương đối</b> thường có hai dạng:
| Dạng biểu đồ | Cách vẽ và đặc điểm | Lưu ý |
| Biểu đồ cột | Trục ngang ghi giá trị, trục đứng ghi tần số tương đối ($\%$); chiều cao mỗi cột bằng tần số tương đối | Dễ so sánh trực tiếp độ chênh lệch giữa các giá trị |
| Biểu đồ hình quạt tròn | Chia hình tròn ($360^\circ$) thành các hình quạt ứng với từng giá trị; hình quạt có tần số tương đối $f\%$ có góc ở tâm là $\alpha = 360^\circ \cdot \dfrac{f}{100} = 3{,}6^\circ \cdot f$ | Thể hiện rõ tỉ trọng của từng phần trong toàn bộ $100\%$ |
### 2. Ví dụ minh hoạ
?? Kết quả xếp loại rèn luyện học kì I của 40 học sinh lớp 9A gồm: 18 Tốt, 14 Khá, 6 Đạt, 2 Chưa đạt. Lập bảng tần số tương đối cho mẫu dữ liệu trên.
=> Cỡ mẫu $N = 18 + 14 + 6 + 2 = 40$.
=> Tần số tương đối của từng mức xếp loại:
=> Mức Tốt: $f_1 = \dfrac{18}{40}\cdot 100\% = 45\%$.
=> Mức Khá: $f_2 = \dfrac{14}{40}\cdot 100\% = 35\%$.
=> Mức Đạt: $f_3 = \dfrac{6}{40}\cdot 100\% = 15\%$.
=> Mức Chưa đạt: $f_4 = \dfrac{2}{40}\cdot 100\% = 5\%$.
=> Kiểm tra tổng: $45\% + 35\% + 15\% + 5\% = 100\%$.
?? Biểu diễn bảng tần số tương đối ở Ví dụ 1 bằng biểu đồ hình quạt tròn. Tính số đo góc ở tâm của từng hình quạt.
=> Với mỗi tần số tương đối $f\%$, góc ở tâm bằng $360^\circ \cdot \dfrac{f}{100} = 3{,}6^\circ \cdot f$.
=> Mức Tốt ($45\%$): $3{,}6^\circ \cdot 45 = 162^\circ$.
=> Mức Khá ($35\%$): $3{,}6^\circ \cdot 35 = 126^\circ$.
=> Mức Đạt ($15\%$): $3{,}6^\circ \cdot 15 = 54^\circ$.
=> Mức Chưa đạt ($5\%$): $3{,}6^\circ \cdot 5 = 18^\circ$.
=> Kiểm tra tổng góc ở tâm: $162^\circ + 126^\circ + 54^\circ + 18^\circ = 360^\circ$.
?? Khảo sát môn thể thao yêu thích của học sinh khối 9, người ta thấy có 36 học sinh chọn cầu lông, chiếm $24\%$ tổng số học sinh được khảo sát. Biết tỉ lệ chọn bóng đá là $40\%$. Tính tổng số học sinh được khảo sát và số học sinh chọn bóng đá.
=> Gọi cỡ mẫu là $N$. Vì 36 học sinh ứng với $f = 24\% = 0{,}24$, ta có: $N = \dfrac{36}{0{,}24} = 150$ (học sinh).
=> Số học sinh chọn bóng đá là: $m = 150 \cdot 40\% = 150 \cdot 0{,}4 = 60$ (học sinh).
?? Lớp 9A có 40 học sinh với 12 bạn đạt điểm giỏi môn Toán; lớp 9B có 50 học sinh với 14 bạn đạt điểm giỏi môn Toán. Hỏi lớp nào có tỉ lệ học sinh giỏi Toán cao hơn?
=> Tần số tương đối học sinh giỏi Toán lớp 9A: $f_A = \dfrac{12}{40}\cdot 100\% = 30\%$.
=> Tần số tương đối học sinh giỏi Toán lớp 9B: $f_B = \dfrac{14}{50}\cdot 100\% = 28\%$.
=> Vì $30\% > 28\%$ nên dù lớp 9B có nhiều bạn giỏi hơn về số lượng, lớp 9A vẫn có tỉ lệ học sinh giỏi Toán cao hơn.
### 3. Lỗi hay gặp
x Quên nhân $100\%$ khi viết tần số tương đối theo phần trăm (ví dụ viết $\dfrac{18}{40} = 0{,}45\%$, sai; đúng phải là $45\%$).
x Tính góc ở tâm hình quạt tròn nhầm sang nhân với $180^\circ$ thay vì $360^\circ$.
x Khi làm tròn các tần số tương đối lẻ, tổng các số đã làm tròn có thể lệch $99{,}9\%$ hoặc $100{,}1\%$ – cần ghi chú đã làm tròn.
### 4. Mẹo nhớ
> $1\%$ trên biểu đồ hình quạt tròn ứng với đúng $3{,}6^\circ$ ở tâm.
> Tần số là "bao nhiêu cái", tần số tương đối là "chiếm bao nhiêu phần trăm".

## Bài 24. Bảng tần số, tần số tương đối ghép nhóm và biểu đồ
### 1. Lý thuyết trọng tâm
- Khi mẫu số liệu có rất nhiều giá trị khác nhau (như chiều cao, cân nặng, thời gian, thu nhập), ta ghép các số liệu thành từng <b>nhóm</b> (khoảng) có dạng $[a; b)$ để dễ thống kê và biểu diễn.
! Nhóm số liệu $[a; b)$ gồm tất cả các giá trị $x$ thoả mãn $a \le x < b$ (lấy đầu mút trái $a$, <b>không lấy</b> đầu mút phải $b$).
- Độ dài (bề rộng) của nhóm $[a; b)$ là $b - a$. Thông thường, các nhóm được chia có độ dài bằng nhau.
- <b>Tần số của nhóm</b> là số giá trị của mẫu số liệu rơi vào nhóm đó. Tổng tần số của tất cả các nhóm bằng cỡ mẫu $N$.
! <b>Tần số tương đối của nhóm</b>: $f_i = \dfrac{m_i}{N} \cdot 100\%$, với $m_i$ là tần số của nhóm thứ $i$ và $N$ là cỡ mẫu. Tổng các tần số tương đối ghép nhóm bằng $100\%$.
- <b>Biểu đồ tần số ghép nhóm</b> và <b>biểu đồ tần số tương đối ghép nhóm</b>:
| Dạng biểu đồ | Đặc điểm quan trọng |
| Biểu đồ cột (ghép nhóm) | Các cột hình chữ nhật vẽ <b>liền kề nhau</b> (không có khoảng trống giữa các cột liên tiếp); chiều rộng cột là độ dài nhóm $[a; b)$, chiều cao cột là tần số (hoặc tần số tương đối) của nhóm đó |
| Biểu đồ đoạn thẳng (ghép nhóm) | Lấy <b>giá trị đại diện</b> của mỗi nhóm $[a; b)$ là trung điểm $c = \dfrac{a + b}{2}$ làm hoành độ, tần số (hoặc tần số tương đối) làm tung độ, rồi nối các điểm liên tiếp bằng đoạn thẳng |
### 2. Ví dụ minh hoạ
?? Thời gian giải một bài toán (đơn vị: phút) của 16 học sinh là: $4;\ 7;\ 5;\ 11;\ 8;\ 6;\ 13;\ 9;\ 10;\ 5;\ 12;\ 7;\ 8;\ 14;\ 6;\ 9$. Ghép mẫu số liệu thành 4 nhóm $[4; 7)$, $[7; 10)$, $[10; 13)$, $[13; 16)$ rồi lập bảng tần số và tần số tương đối ghép nhóm.
=> Chú ý quy tắc nửa khoảng $[a; b)$: lấy $a$, không lấy $b$.
=> Nhóm $[4; 7)$ gồm các số $4;\ 5;\ 6;\ 5;\ 6 \Rightarrow m_1 = 5$, $f_1 = \dfrac{5}{16}\cdot 100\% = 31{,}25\%$.
=> Nhóm $[7; 10)$ gồm các số $7;\ 8;\ 9;\ 7;\ 8;\ 9 \Rightarrow m_2 = 6$, $f_2 = \dfrac{6}{16}\cdot 100\% = 37{,}5\%$.
=> Nhóm $[10; 13)$ gồm các số $11;\ 10;\ 12 \Rightarrow m_3 = 3$, $f_3 = \dfrac{3}{16}\cdot 100\% = 18{,}75\%$.
=> Nhóm $[13; 16)$ gồm các số $13;\ 14 \Rightarrow m_4 = 2$, $f_4 = \dfrac{2}{16}\cdot 100\% = 12{,}5\%$.
=> Kiểm tra: $m_1 + m_2 + m_3 + m_4 = 5 + 6 + 3 + 2 = 16 = N$; tổng tần số tương đối $= 31{,}25\% + 37{,}5\% + 18{,}75\% + 12{,}5\% = 100\%$.
?? Chiều cao (cm) của 50 học sinh khối 9 được thống kê theo các nhóm: $[150; 155)$ có 8 bạn, $[155; 160)$ có 15 bạn, $[160; 165)$ có 17 bạn, $[165; 170)$ có 10 bạn. Tính tỉ lệ phần trăm học sinh cao từ $160\text{ cm}$ trở lên và tìm giá trị đại diện của từng nhóm.
=> Học sinh cao từ $160\text{ cm}$ trở lên thuộc hai nhóm $[160; 165)$ và $[165; 170)$, có tổng tần số là $17 + 10 = 27$ (học sinh).
=> Tỉ lệ phần trăm tương ứng là: $\dfrac{27}{50}\cdot 100\% = 54\%$.
=> Giá trị đại diện $c = \dfrac{a+b}{2}$ của 4 nhóm lần lượt là: $152{,}5;\ 157{,}5;\ 162{,}5;\ 167{,}5$ (cm).
?? Một biểu đồ cột tần số tương đối ghép nhóm biểu diễn cân nặng của 80 công nhân có các cột: $[45; 55)$ cao $15\%$, $[55; 65)$ cao $45\%$, $[65; 75)$ cao $30\%$, $[75; 85)$ cao $10\%$. Hỏi có bao nhiêu công nhân nặng dưới $65\text{ kg}$?
=> Công nhân nặng dưới $65\text{ kg}$ thuộc hai nhóm $[45; 55)$ và $[55; 65)$.
=> Tổng tần số tương đối của hai nhóm này là: $15\% + 45\% = 60\%$.
=> Số công nhân nặng dưới $65\text{ kg}$ là: $80 \cdot 60\% = 80 \cdot 0{,}6 = 48$ (công nhân).
### 3. Lỗi hay gặp
x Xếp giá trị đúng bằng đầu mút phải $b$ vào nhầm nhóm $[a; b)$. Ví dụ số $7$ phải xếp vào nhóm $[7; 10)$, <b>không</b> xếp vào $[4; 7)$.
x Vẽ các cột trong biểu đồ tần số ghép nhóm tách rời nhau thay vì vẽ liền kề nhau.
x Quên chia đôi $(a + b)$ khi tìm giá trị đại diện của nhóm để vẽ biểu đồ đoạn thẳng ghép nhóm.
### 4. Mẹo nhớ
> Nửa khoảng $[a; b)$: "ngoặc vuông thì lấy, ngoặc tròn thì nhường sang nhóm sau".
> Biểu đồ ghép nhóm: cột <b>dính liền</b>; đoạn thẳng chấm tại <b>trung điểm</b> nhóm.

# Chương VIII. Xác suất của biến cố trong một số mô hình xác suất đơn giản
## Bài 25. Phép thử ngẫu nhiên và không gian mẫu
### 1. Lý thuyết trọng tâm
- <b>Phép thử ngẫu nhiên</b> (gọi tắt là phép thử) là một thí nghiệm hay hành động mà ta không thể biết trước kết quả chính xác của nó, nhưng biết được tập hợp tất cả các kết quả có thể xảy ra.
- <b>Không gian mẫu</b> của một phép thử là tập hợp tất cả các kết quả có thể xảy ra của phép thử đó, kí hiệu là $\Omega$ (đọc là ô-mê-ga).
! Số phần tử của không gian mẫu được kí hiệu là $n(\Omega)$.
- Một <b>kết quả có thể</b> (kết quả sơ cấp) là một phần tử của không gian mẫu $\Omega$.
- <b>Cách liệt kê không gian mẫu đầy đủ, không sót, không trùng:</b>
| Phương pháp | Áp dụng khi | Ví dụ |
| Liệt kê trực tiếp | Phép thử 1 bước (gieo 1 xúc xắc, rút 1 thẻ) | Gieo 1 xúc xắc: $\Omega = \{1; 2; 3; 4; 5; 6\}$, $n(\Omega) = 6$ |
| Bảng hai chiều (lập bảng) | Phép thử gồm 2 hành động nối tiếp hoặc đồng thời (gieo 2 xúc xắc, lấy lần lượt 2 thẻ) | Gieo 2 xúc xắc: bảng $6 \times 6$, mỗi ô là cặp $(i; j)$, $n(\Omega) = 36$ |
| Sơ đồ hình cây | Phép thử nhiều bước liên tiếp (tung đồng xu 3 lần, chọn món ăn nhiều công đoạn) | Tung đồng xu 3 lần: $2 \cdot 2 \cdot 2 = 8$ nhánh, $n(\Omega) = 8$ |
- <b>Chú ý thứ tự:</b> Khi lấy lần lượt có hoàn lại hoặc không hoàn lại, mỗi kết quả là một cặp có thứ tự $(a; b)$ (với $(a; b) \ne (b; a)$ nếu $a \ne b$). Khi lấy đồng thời (cùng lúc) 2 vật giống hệt nhau về vai trò, ta chỉ xét tập hợp $\{a; b\}$ (không phân biệt thứ tự).
### 2. Ví dụ minh hoạ
?? Tung một đồng xu cân đối hai lần liên tiếp. Mô tả không gian mẫu $\Omega$ và tính $n(\Omega)$ (kí hiệu S là mặt sấp, N là mặt ngửa).
=> Mỗi kết quả là một cặp có thứ tự gồm kết quả lần 1 và lần 2.
=> Dùng sơ đồ hình cây: lần 1 có 2 khả năng (S, N); với mỗi khả năng của lần 1, lần 2 lại có 2 khả năng (S, N).
=> Không gian mẫu: $\Omega = \{\text{SS};\ \text{SN};\ \text{NS};\ \text{NN}\}$.
=> Số phần tử của không gian mẫu: $n(\Omega) = 4$.
?? Một hộp có 4 tấm thẻ được đánh số 1, 2, 3, 4. Rút ngẫu nhiên lần lượt hai tấm thẻ (thẻ rút ra lần thứ nhất không bỏ lại vào hộp). Mô tả không gian mẫu $\Omega$ và tìm $n(\Omega)$.
=> Gọi kết quả là cặp $(a; b)$ với $a$ là số thẻ rút lần 1, $b$ là số thẻ rút lần 2. Vì không bỏ lại nên $a \ne b$.
=> Liệt kê theo từng giá trị của $a$:
=> Với $a = 1$: $(1; 2),\ (1; 3),\ (1; 4)$. Với $a = 2$: $(2; 1),\ (2; 3),\ (2; 4)$.
=> Với $a = 3$: $(3; 1),\ (3; 2),\ (3; 4)$. Với $a = 4$: $(4; 1),\ (4; 2),\ (4; 3)$.
=> Vậy $\Omega = \{(1;2);(1;3);(1;4);(2;1);(2;3);(2;4);(3;1);(3;2);(3;4);(4;1);(4;2);(4;3)\}$ và $n(\Omega) = 4 \cdot 3 = 12$.
?? Cũng hộp thẻ gồm 4 thẻ đánh số 1, 2, 3, 4 ở Ví dụ 2, nhưng lần này rút <b>đồng thời</b> (cùng lúc) 2 tấm thẻ. Mô tả không gian mẫu $\Omega$ và tìm $n(\Omega)$.
=> Rút đồng thời 2 thẻ nên không phân biệt thứ tự: cặp $\{1; 2\}$ và $\{2; 1\}$ là một kết quả.
=> Liệt kê các cặp $(a; b)$ với $a < b$: $\{1; 2\},\ \{1; 3\},\ \{1; 4\},\ \{2; 3\},\ \{2; 4\},\ \{3; 4\}$.
=> Vậy $n(\Omega) = 6$.
?? Gieo đồng thời hai con xúc xắc cân đối (một màu đỏ, một màu xanh). Tính số phần tử của không gian mẫu $\Omega$ và liệt kê các kết quả mà tổng số chấm trên hai con xúc xắc bằng 7.
=> Mỗi kết quả là cặp $(i; j)$ với $i$ là số chấm xúc xắc đỏ, $j$ là số chấm xúc xắc xanh ($i, j \in \{1; 2; 3; 4; 5; 6\}$).
=> Lập bảng $6 \times 6$ ta có $n(\Omega) = 6 \cdot 6 = 36$.
=> Các kết quả có $i + j = 7$ là: $(1; 6),\ (2; 5),\ (3; 4),\ (4; 3),\ (5; 2),\ (6; 1)$ (gồm 6 kết quả).
### 3. Lỗi hay gặp
x Nhầm giữa "rút lần lượt không hoàn lại" ($n(\Omega) = 12$) với "rút lần lượt có hoàn lại" ($n(\Omega) = 16$) hoặc "rút đồng thời" ($n(\Omega) = 6$).
x Khi gieo 2 con xúc xắc, coi $(2; 5)$ và $(5; 2)$ là giống nhau rồi đếm $n(\Omega) = 21$ (khiến các kết quả không còn đồng khả năng). Luôn phân biệt thứ tự hai xúc xắc để $n(\Omega) = 36$ đồng khả năng!
### 4. Mẹo nhớ
> Phân biệt 3 kiểu chọn 2 vật từ $k$ vật: Có hoàn lại $\to k \cdot k$; Lần lượt không hoàn lại $\to k(k-1)$; Đồng thời $\to \dfrac{k(k-1)}{2}$.
> Cứ có 2 bước thì lập <b>bảng</b>; 3 bước trở lên thì vẽ <b>sơ đồ cây</b> để không bỏ sót.

## Bài 26. Xác suất của biến cố liên quan tới phép thử
### 1. Lý thuyết trọng tâm
- <b>Biến cố</b> liên quan đến một phép thử là một sự kiện có thể xảy ra hoặc không xảy ra khi thực hiện phép thử. Mỗi biến cố $A$ tương ứng với một tập con của không gian mẫu $\Omega$ (gồm các <b>kết quả thuận lợi</b> cho $A$).
- Số kết quả thuận lợi cho biến cố $A$ kí hiệu là $n(A)$.
- <b>Mô hình xác suất đồng khả năng:</b> Khi mọi kết quả có thể của phép thử đều có khả năng xảy ra như nhau (đồng khả năng), xác suất của biến cố $A$, kí hiệu $P(A)$, được tính theo công thức:
! $P(A) = \dfrac{n(A)}{n(\Omega)}$
- <b>Các tính chất cơ bản của xác suất:</b>
! $0 \le P(A) \le 1$ với mọi biến cố $A$.
- Biến cố <b>không thể</b> (không có kết quả thuận lợi nào, $n(A) = 0$) có xác suất bằng $0$.
- Biến cố <b>chắc chắn</b> (mọi kết quả của $\Omega$ đều thuận lợi, $n(A) = n(\Omega)$) có xác suất bằng $1$.
- <b>Quy trình 4 bước tính xác suất của biến cố $A$:</b>
- Bước 1: Mô tả không gian mẫu $\Omega$ (đảm bảo các kết quả đồng khả năng) và tính $n(\Omega)$.
- Bước 2: Liệt kê các kết quả thuận lợi cho biến cố $A$ và tính $n(A)$.
- Bước 3: Tính $P(A) = \dfrac{n(A)}{n(\Omega)}$ và rút gọn phân số (hoặc đổi sang số thập phân / phần trăm nếu đề yêu cầu).
- Bước 4: Kiểm tra điều kiện $0 \le P(A) \le 1$.
### 2. Ví dụ minh hoạ
?? Gieo một con xúc xắc cân đối và đồng chất một lần. Tính xác suất của các biến cố: a) $A$: "Mặt xuất hiện có số chấm là số nguyên tố"; b) $B$: "Mặt xuất hiện có số chấm chia hết cho 3".
=> Không gian mẫu: $\Omega = \{1; 2; 3; 4; 5; 6\}$, $n(\Omega) = 6$. Do xúc xắc cân đối và đồng chất nên 6 kết quả là đồng khả năng.
=> a) Các số nguyên tố trong $\Omega$ là $2;\ 3;\ 5$ (chú ý 1 không phải số nguyên tố). Vậy $n(A) = 3$.
=> $P(A) = \dfrac{n(A)}{n(\Omega)} = \dfrac{3}{6} = \dfrac{1}{2} = 0{,}5$.
=> b) Các số chia hết cho 3 trong $\Omega$ là $3;\ 6$. Vậy $n(B) = 2$.
=> $P(B) = \dfrac{n(B)}{n(\Omega)} = \dfrac{2}{6} = \dfrac{1}{3}$.
?? Gieo đồng thời hai con xúc xắc cân đối và đồng chất. Tính xác suất của biến cố $C$: "Tổng số chấm trên hai con xúc xắc lớn hơn 9".
=> Không gian mẫu gồm 36 cặp $(i; j)$ đồng khả năng ($1 \le i, j \le 6$), nên $n(\Omega) = 36$.
=> Tổng lớn hơn 9 nghĩa là $i + j \in \{10; 11; 12\}$.
=> Liệt kê các kết quả thuận lợi cho $C$:
=> Tổng bằng 10: $(4; 6),\ (5; 5),\ (6; 4)$ (3 kết quả).
=> Tổng bằng 11: $(5; 6),\ (6; 5)$ (2 kết quả).
=> Tổng bằng 12: $(6; 6)$ (1 kết quả).
=> Vậy $n(C) = 3 + 2 + 1 = 6$, suy ra $P(C) = \dfrac{6}{36} = \dfrac{1}{6}$.
?? Một hộp có 5 quả bóng cùng kích thước và khối lượng, gồm 2 bóng đỏ (Đ1, Đ2) và 3 bóng xanh (X1, X2, X3). Lấy ngẫu nhiên đồng thời 2 quả bóng từ hộp. Tính xác suất của biến cố $D$: "Hai quả bóng lấy ra có cùng màu".
=> Đánh số 5 quả bóng để các cặp đồng khả năng. Số cặp đồng thời (không tính thứ tự) là: $n(\Omega) = \dfrac{5 \cdot 4}{2} = 10$.
=> Các kết quả thuận lợi cho $D$ (hai bóng cùng màu):
=> Cùng màu đỏ: $\{\text{Đ1}; \text{Đ2}\}$ (1 kết quả).
=> Cùng màu xanh: $\{\text{X1}; \text{X2}\},\ \{\text{X1}; \text{X3}\},\ \{\text{X2}; \text{X3}\}$ (3 kết quả).
=> Vậy $n(D) = 1 + 3 = 4$, suy ra $P(D) = \dfrac{4}{10} = \dfrac{2}{5} = 0{,}4$.
?? Viết ngẫu nhiên một số tự nhiên có hai chữ số. Tính xác suất của biến cố $E$: "Số được viết là số chính phương".
=> Các số tự nhiên có hai chữ số chạy từ 10 đến 99, nên $n(\Omega) = 99 - 10 + 1 = 90$ (các số đồng khả năng).
=> Các số chính phương có hai chữ số là: $4^2 = 16,\ 5^2 = 25,\ 6^2 = 36,\ 7^2 = 49,\ 8^2 = 64,\ 9^2 = 81$.
=> Có $n(E) = 6$ kết quả thuận lợi.
=> Vậy $P(E) = \dfrac{6}{90} = \dfrac{1}{15}$.
### 3. Lỗi hay gặp
x Quên kiểm tra tính <b>đồng khả năng</b> của không gian mẫu. Ví dụ: hộp có 2 bóng đỏ, 3 bóng xanh mà viết $\Omega = \{\text{Đỏ}; \text{Xanh}\}$ rồi kết luận $P(\text{Đỏ}) = \dfrac{1}{2}$ là sai (đúng là $\dfrac{2}{5}$). Phải đánh số phân biệt từng quả bóng!
x Tính ra xác suất lớn hơn 1 hoặc âm mà không phát hiện ra sai sót.
x Nhầm số 1 là số nguyên tố, hoặc nhầm "lớn hơn 9" với "lớn hơn hoặc bằng 9".
### 4. Mẹo nhớ
> Công thức vàng: $P(A) = \dfrac{\text{Số kết quả thuận lợi}}{\text{Tổng số kết quả đồng khả năng}}$.
> Hễ có nhiều vật cùng màu (bóng, bi, thẻ), hãy <b>đánh số 1, 2, 3...</b> cho từng vật để không gian mẫu luôn đồng khả năng!

# Chương IX. Đường tròn ngoại tiếp và đường tròn nội tiếp
## Bài 27. Góc nội tiếp
### 1. Lý thuyết trọng tâm
- <b>Định nghĩa:</b> <b>Góc nội tiếp</b> là góc có <b>đỉnh nằm trên đường tròn</b> và <b>hai cạnh chứa hai dây cung</b> của đường tròn đó. Cung nằm bên trong góc gọi là <b>cung bị chắn</b>.
! <b>Định lí (số đo góc nội tiếp):</b> Trong một đường tròn, số đo của góc nội tiếp bằng <b>nửa số đo của cung bị chắn</b>.
! Nếu $\widehat{AMB}$ là góc nội tiếp chắn cung $AB$ của đường tròn $(O)$ thì: $\widehat{AMB} = \dfrac{1}{2}\,\text{sđ}\overset{\frown}{AB} = \dfrac{1}{2}\widehat{AOB}$ (với $\overset{\frown}{AB}$ là cung nhỏ).
- <b>Các hệ quả quan trọng (trong một đường tròn hoặc hai đường tròn bằng nhau):</b>
| Hệ quả | Nội dung | Ứng dụng thường gặp |
| 1 | Các góc nội tiếp bằng nhau chắn các cung bằng nhau | Chứng minh hai cung (hoặc hai dây) bằng nhau |
| 2 | Các góc nội tiếp cùng chắn một cung (hoặc chắn các cung bằng nhau) thì <b>bằng nhau</b> | Chứng minh hai góc bằng nhau, chứng minh tam giác đồng dạng |
| 3 | Góc nội tiếp nhỏ hơn hoặc bằng $90^\circ$ có số đo bằng nửa số đo của góc ở tâm cùng chắn một cung | Tính nhanh góc nội tiếp từ góc ở tâm và ngược lại |
| 4 | Góc nội tiếp chắn <b>nửa đường tròn</b> là <b>góc vuông</b> ($90^\circ$) | Chứng minh hai đường thẳng vuông góc, tam giác vuông |
- Nhắc lại: Số đo cung nhỏ bằng số đo góc ở tâm chắn cung đó; số đo cung lớn bằng $360^\circ$ trừ số đo cung nhỏ; số đo nửa đường tròn bằng $180^\circ$.
### 2. Ví dụ minh hoạ
?? Cho đường tròn $(O)$ và hai điểm $A, B$ thuộc đường tròn sao cho góc ở tâm $\widehat{AOB} = 110^\circ$. Lấy điểm $C$ trên cung lớn $AB$ và điểm $D$ trên cung nhỏ $AB$. Tính số đo các góc $\widehat{ACB}$ và $\widehat{ADB}$.
=> Số đo cung nhỏ $AB$ bằng góc ở tâm chắn nó: $\text{sđ}\overset{\frown}{AmB} = \widehat{AOB} = 110^\circ$.
=> Góc nội tiếp $\widehat{ACB}$ chắn cung nhỏ $AB$, nên $\widehat{ACB} = \dfrac{1}{2}\,\text{sđ}\overset{\frown}{AmB} = \dfrac{1}{2}\cdot 110^\circ = 55^\circ$.
=> Số đo cung lớn $AB$ là: $\text{sđ}\overset{\frown}{AnB} = 360^\circ - 110^\circ = 250^\circ$.
=> Góc nội tiếp $\widehat{ADB}$ chắn cung lớn $AB$, nên $\widehat{ADB} = \dfrac{1}{2}\cdot 250^\circ = 125^\circ$.
?? Cho đường tròn $(O)$ đường kính $AB = 10\text{ cm}$. Lấy điểm $C$ trên đường tròn sao cho $AC = 6\text{ cm}$. Tính độ dài $BC$ và số đo $\widehat{ACB}$.
=> Vì $AB$ là đường kính của $(O)$ nên góc nội tiếp $\widehat{ACB}$ chắn nửa đường tròn.
=> Suy ra $\widehat{ACB} = 90^\circ$, tức $\triangle ABC$ vuông tại $C$.
=> Áp dụng định lí Pythagore trong $\triangle ABC$ vuông tại $C$: $BC = \sqrt{AB^2 - AC^2} = \sqrt{10^2 - 6^2} = \sqrt{64} = 8\text{ (cm)}$.
?? Cho đường tròn $(O)$, hai dây $AB$ và $CD$ cắt nhau tại điểm $M$ nằm bên trong đường tròn. Chứng minh $\triangle MAC \sim \triangle MDB$, từ đó suy ra $MA \cdot MB = MC \cdot MD$.
=> Xét $\triangle MAC$ và $\triangle MDB$ có:
=> $\widehat{AMC} = \widehat{DMB}$ (hai góc đối đỉnh).
=> $\widehat{ACM} = \widehat{DBM}$ (hai góc nội tiếp cùng chắn cung $AD$ của đường tròn $(O)$).
=> Suy ra $\triangle MAC \sim \triangle MDB$ (g.g).
=> Do đó $\dfrac{MA}{MD} = \dfrac{MC}{MB} \Rightarrow MA \cdot MB = MC \cdot MD$ (đpcm).
?? Cho tam giác $ABC$ có ba góc nhọn nội tiếp đường tròn $(O)$, đường kính $AD$. Kẻ đường cao $AH$ của $\triangle ABC$. Chứng minh $\widehat{BAH} = \widehat{CAD}$.
=> Vì $AD$ là đường kính nên $\widehat{ACD} = 90^\circ$ (góc nội tiếp chắn nửa đường tròn), suy ra $\triangle ACD$ vuông tại $C$.
=> Xét $\triangle ABH$ vuông tại $H$ và $\triangle ADC$ vuông tại $C$:
=> $\widehat{ABH} = \widehat{ADC}$ (hai góc nội tiếp cùng chắn cung $AC$).
=> Trong hai tam giác vuông có một cặp góc nhọn bằng nhau thì cặp góc nhọn còn lại cũng bằng nhau: $\widehat{BAH} = 90^\circ - \widehat{ABH} = 90^\circ - \widehat{ADC} = \widehat{CAD}$ (đpcm).
### 3. Lỗi hay gặp
x Nhầm góc có đỉnh ở <b>tâm</b> hoặc <b>bên trong</b> đường tròn là góc nội tiếp. Góc nội tiếp bắt buộc phải có đỉnh nằm <b>trên</b> đường tròn và hai cạnh chứa hai dây cung.
x Quên phân biệt cung nhỏ và cung lớn khi tính góc nội tiếp: điểm nằm trên cung nhỏ $AB$ tạo góc nội tiếp chắn <b>cung lớn</b> $AB$ (góc tù), không phải cung nhỏ.
x Nhầm công thức thành $\widehat{AMB} = 2\widehat{AOB}$ (đúng là góc nội tiếp bằng <b>một nửa</b> góc ở tâm cùng chắn một cung).
### 4. Mẹo nhớ
> Góc nội tiếp = <b>nửa</b> cung bị chắn = <b>nửa</b> góc ở tâm cùng chắn cung đó.
> Thấy <b>đường kính</b> là nghĩ ngay tới <b>góc vuông $90^\circ$</b> (góc nội tiếp chắn nửa đường tròn).

## Bài 28. Đường tròn ngoại tiếp và đường tròn nội tiếp của một tam giác
### 1. Lý thuyết trọng tâm
- <b>Đường tròn ngoại tiếp tam giác:</b> là đường tròn đi qua cả ba đỉnh của tam giác (khi đó tam giác gọi là <b>nội tiếp</b> đường tròn).
! Mọi tam giác đều có đúng <b>một</b> đường tròn ngoại tiếp. Tâm của đường tròn ngoại tiếp là <b>giao điểm của ba đường trung trực</b> của tam giác (cách đều ba đỉnh $OA = OB = OC = R$).
- <b>Đường tròn nội tiếp tam giác:</b> là đường tròn tiếp xúc với cả ba cạnh của tam giác (khi đó tam giác gọi là <b>ngoại tiếp</b> đường tròn).
! Mọi tam giác đều có đúng <b>một</b> đường tròn nội tiếp. Tâm của đường tròn nội tiếp là <b>giao điểm của ba đường phân giác trong</b> của tam giác (cách đều ba cạnh một khoảng bằng bán kính $r$).
- <b>Các trường hợp đặc biệt cực kì quan trọng:</b>
| Loại tam giác | Tâm đường tròn ngoại tiếp $O$ và bán kính $R$ | Tâm đường tròn nội tiếp $I$ và bán kính $r$ |
| Tam giác vuông cạnh huyền $c$, hai cạnh góc vuông $a, b$ | $O$ là <b>trung điểm cạnh huyền</b>; $R = \dfrac{c}{2}$ | $I$ là giao 3 phân giác; $r = \dfrac{a + b - c}{2}$ |
| Tam giác đều cạnh $a$ | $O$ là trọng tâm (giao 3 trung tuyến/đường cao); $R = \dfrac{a\sqrt{3}}{3}$ | $I \equiv O$ (trùng tâm ngoại tiếp); $r = \dfrac{a\sqrt{3}}{6} = \dfrac{R}{2}$ |
| Tam giác thường (diện tích $S$, nửa chu vi $p = \dfrac{a+b+c}{2}$) | $O$ nằm trong nếu nhọn, trên cạnh huyền nếu vuông, ngoài nếu tù | $I$ luôn nằm <b>bên trong</b> tam giác; $S = p \cdot r \Rightarrow r = \dfrac{S}{p}$ |
### 2. Ví dụ minh hoạ
?? Cho tam giác $ABC$ vuông tại $A$ có $AB = 6\text{ cm}$, $AC = 8\text{ cm}$. Tính bán kính đường tròn ngoại tiếp $R$ và bán kính đường tròn nội tiếp $r$ của $\triangle ABC$.
=> Áp dụng định lí Pythagore trong $\triangle ABC$ vuông tại $A$: $BC = \sqrt{AB^2 + AC^2} = \sqrt{6^2 + 8^2} = 10\text{ (cm)}$.
=> Tâm đường tròn ngoại tiếp là trung điểm cạnh huyền $BC$, nên bán kính $R = \dfrac{BC}{2} = \dfrac{10}{2} = 5\text{ (cm)}$.
=> Bán kính đường tròn nội tiếp tam giác vuông: $r = \dfrac{AB + AC - BC}{2} = \dfrac{6 + 8 - 10}{2} = 2\text{ (cm)}$.
=> (Kiểm tra bằng $S = p \cdot r$: $S = \dfrac{6\cdot 8}{2} = 24$, $p = \dfrac{6+8+10}{2} = 12 \Rightarrow r = \dfrac{24}{12} = 2\text{ cm}$, khớp hoàn toàn).
?? Cho tam giác đều $ABC$ có cạnh $a = 6\text{ cm}$. Tính bán kính đường tròn ngoại tiếp $R$ và bán kính đường tròn nội tiếp $r$ của $\triangle ABC$.
=> Trong tam giác đều cạnh $a$, đường cao là $h = \dfrac{a\sqrt{3}}{2} = \dfrac{6\sqrt{3}}{2} = 3\sqrt{3}\text{ (cm)}$.
=> Tâm đường tròn ngoại tiếp và nội tiếp trùng với trọng tâm $O$, chia đường cao theo tỉ số $2 : 1$.
=> Bán kính đường tròn ngoại tiếp: $R = \dfrac{2}{3}h = \dfrac{a\sqrt{3}}{3} = \dfrac{6\sqrt{3}}{3} = 2\sqrt{3}\text{ (cm)}$.
=> Bán kính đường tròn nội tiếp: $r = \dfrac{1}{3}h = \dfrac{R}{2} = \sqrt{3}\text{ (cm)}$.
?? Cho tam giác $ABC$ nội tiếp đường tròn $(O; R)$ với $R = 4\text{ cm}$ và góc $\widehat{BAC} = 60^\circ$. Tính độ dài dây $BC$.
=> Góc ở tâm chắn cung nhỏ $BC$ là $\widehat{BOC} = 2\widehat{BAC} = 2 \cdot 60^\circ = 120^\circ$.
=> Kẻ $OH \perp BC$ tại $H$. Vì $\triangle OBC$ cân tại $O$ ($OB = OC = R = 4\text{ cm}$) nên $OH$ đồng thời là phân giác và trung tuyến: $\widehat{BOH} = 60^\circ$ và $BC = 2BH$.
=> Trong $\triangle OBH$ vuông tại $H$: $BH = OB \cdot \sin 60^\circ = 4 \cdot \dfrac{\sqrt{3}}{2} = 2\sqrt{3}\text{ (cm)}$.
=> Vậy $BC = 2BH = 4\sqrt{3}\text{ (cm)}$.
?? Cho tam giác $ABC$ có ba cạnh $AB = 13\text{ cm}$, $BC = 14\text{ cm}$, $CA = 15\text{ cm}$ và diện tích $S = 84\text{ cm}^2$. Tính bán kính đường tròn nội tiếp $r$ của tam giác.
=> Nửa chu vi tam giác là: $p = \dfrac{13 + 14 + 15}{2} = 21\text{ (cm)}$.
=> Từ công thức $S = p \cdot r$, ta có: $r = \dfrac{S}{p} = \dfrac{84}{21} = 4\text{ (cm)}$.
### 3. Lỗi hay gặp
x Nhầm lẫn giữa hai tâm: tâm <b>ngoại tiếp</b> là giao 3 đường <b>trung trực</b> (không phải phân giác), còn tâm <b>nội tiếp</b> là giao 3 đường <b>phân giác</b> (không phải trung trực).
x Nhầm công thức $R$ và $r$ của tam giác đều: $R = \dfrac{a\sqrt{3}}{3}$ (lớn gấp đôi $r$), còn $r = \dfrac{a\sqrt{3}}{6}$.
x Quên chia đôi cạnh huyền khi tính bán kính ngoại tiếp tam giác vuông ($R = \dfrac{c}{2}$, không phải $R = c$).
### 4. Mẹo nhớ
> <b>Ngoại – Trực</b> (ngoại tiếp là giao 3 trung trực, đi qua 3 đỉnh); <b>Nội – Phân</b> (nội tiếp là giao 3 phân giác, tiếp xúc 3 cạnh).
> Tam giác đều: $h = \dfrac{a\sqrt{3}}{2}$, nhớ $R = \dfrac{2}{3}h$ và $r = \dfrac{1}{3}h$ nên $R = 2r$.

## Bài 29. Tứ giác nội tiếp
### 1. Lý thuyết trọng tâm
- <b>Định nghĩa:</b> Một tứ giác có <b>cả bốn đỉnh nằm trên một đường tròn</b> được gọi là <b>tứ giác nội tiếp đường tròn</b> (gọi tắt là tứ giác nội tiếp). Đường tròn đó gọi là đường tròn ngoại tiếp tứ giác.
! <b>Định lí (tính chất góc của tứ giác nội tiếp):</b> Trong một tứ giác nội tiếp, <b>tổng số đo hai góc đối nhau bằng $180^\circ$</b>.
! Nếu tứ giác $ABCD$ nội tiếp đường tròn $(O)$ thì: $\widehat{A} + \widehat{C} = 180^\circ$ và $\widehat{B} + \widehat{D} = 180^\circ$.
- Hệ quả: Trong tứ giác nội tiếp, <b>góc ngoài</b> tại một đỉnh bằng <b>góc trong ở đỉnh đối diện</b>.
- <b>Đường tròn ngoại tiếp hình chữ nhật và hình vuông:</b>
| Hình | Tâm đường tròn ngoại tiếp $O$ | Bán kính $R$ |
| Hình chữ nhật kích thước $a, b$ | Giao điểm hai đường chéo | $R = \dfrac{d}{2} = \dfrac{\sqrt{a^2 + b^2}}{2}$ (nửa độ dài đường chéo) |
| Hình vuông cạnh $a$ | Giao điểm hai đường chéo | $R = \dfrac{a\sqrt{2}}{2}$ |
- <b>Dấu hiệu nhận biết tứ giác nội tiếp (thường dùng trong chứng minh):</b>
- (1) Tứ giác có tổng hai góc đối nhau bằng $180^\circ$ (đặc biệt: hai góc đối đều bằng $90^\circ$).
- (2) Tứ giác có bốn đỉnh cách đều một điểm $O$ (ví dụ: hai tam giác vuông có chung cạnh huyền thì 4 đỉnh cùng nằm trên đường tròn đường kính là cạnh huyền đó).
- (3) Tứ giác có góc ngoài tại một đỉnh bằng góc trong ở đỉnh đối diện.
- (4) Tứ giác có hai đỉnh kề nhau cùng nhìn cạnh chứa hai đỉnh còn lại dưới cùng một góc $\alpha$ (tức $\widehat{DAC} = \widehat{DBC}$).
### 2. Ví dụ minh hoạ
?? Cho tứ giác $ABCD$ nội tiếp đường tròn $(O)$, biết $\widehat{A} = 75^\circ$ và $\widehat{B} = 110^\circ$. Tính số đo các góc $\widehat{C}$ và $\widehat{D}$.
=> Vì tứ giác $ABCD$ nội tiếp nên tổng hai góc đối nhau bằng $180^\circ$:
=> $\widehat{A} + \widehat{C} = 180^\circ \Rightarrow \widehat{C} = 180^\circ - 75^\circ = 105^\circ$.
=> $\widehat{B} + \widehat{D} = 180^\circ \Rightarrow \widehat{D} = 180^\circ - 110^\circ = 70^\circ$.
?? Tính bán kính đường tròn ngoại tiếp của: a) Hình chữ nhật $ABCD$ có $AB = 8\text{ cm}$, $BC = 6\text{ cm}$; b) Hình vuông $MNPQ$ có cạnh $a = 10\text{ cm}$.
=> a) Độ dài đường chéo hình chữ nhật: $AC = \sqrt{AB^2 + BC^2} = \sqrt{8^2 + 6^2} = 10\text{ (cm)}$.
=> Bán kính đường tròn ngoại tiếp hình chữ nhật: $R = \dfrac{AC}{2} = \dfrac{10}{2} = 5\text{ (cm)}$.
=> b) Độ dài đường chéo hình vuông: $MP = a\sqrt{2} = 10\sqrt{2}\text{ (cm)}$.
=> Bán kính đường tròn ngoại tiếp hình vuông: $R = \dfrac{10\sqrt{2}}{2} = 5\sqrt{2}\text{ (cm)}$.
?? Cho tam giác $ABC$ nhọn có hai đường cao $BD$ và $CE$ cắt nhau tại $H$. Chứng minh: a) Tứ giác $ADHE$ nội tiếp; b) Tứ giác $BCDE$ nội tiếp.
=> a) Vì $BD, CE$ là đường cao nên $\widehat{ADH} = 90^\circ$ và $\widehat{AEH} = 90^\circ$.
=> Xét tứ giác $ADHE$ có $\widehat{ADH} + \widehat{AEH} = 90^\circ + 90^\circ = 180^\circ$.
=> Hai góc đối có tổng bằng $180^\circ$, hơn nữa $\triangle ADH$ và $\triangle AEH$ là hai tam giác vuông chung cạnh huyền $AH$, nên 4 điểm $A, D, H, E$ cùng thuộc đường tròn đường kính $AH$. Vậy tứ giác $ADHE$ nội tiếp.
=> b) Xét $\triangle BDC$ vuông tại $D$ và $\triangle BEC$ vuông tại $E$: hai tam giác vuông này có chung cạnh huyền $BC$.
=> Gọi $M$ là trung điểm $BC$, ta có $MB = MC = MD = ME = \dfrac{BC}{2}$.
=> Bốn điểm $B, C, D, E$ cùng thuộc đường tròn $(M; \dfrac{BC}{2})$. Vậy tứ giác $BCDE$ nội tiếp.
?? Cho hình thang cân $ABCD$ ($AB \parallel CD$). Chứng minh $ABCD$ là tứ giác nội tiếp.
=> Vì $AB \parallel CD$ nên $\widehat{A} + \widehat{D} = 180^\circ$ (hai góc trong cùng phía).
=> Vì $ABCD$ là hình thang cân nên hai góc kề đáy dưới bằng nhau: $\widehat{C} = \widehat{D}$.
=> Suy ra $\widehat{A} + \widehat{C} = 180^\circ$, nên tứ giác $ABCD$ có tổng hai góc đối bằng $180^\circ$. Vậy hình thang cân $ABCD$ nội tiếp được đường tròn.
### 3. Lỗi hay gặp
x Nhầm hình thoi hoặc hình bình hành nói chung là tứ giác nội tiếp. Hình bình hành chỉ nội tiếp khi là hình chữ nhật; hình thoi chỉ nội tiếp khi là hình vuông (vì cần tổng hai góc đối bằng $180^\circ$).
x Nhầm tổng hai góc <b>kề nhau</b> bằng $180^\circ$ là tứ giác nội tiếp – phải là hai góc <b>đối nhau</b>!
x Quên chỉ ra tâm và bán kính đường tròn ngoại tiếp khi bài toán yêu cầu "chỉ ra đường tròn đi qua bốn điểm".
### 4. Mẹo nhớ
> Trong các tứ giác đặc biệt: <b>Hình chữ nhật, hình vuông, hình thang cân</b> luôn nội tiếp được đường tròn!
> Thấy <b>hai góc vuông đối nhau</b> (như $ADHE$) → đường tròn đường kính là đoạn nối hai đỉnh còn lại; thấy <b>hai góc vuông kề nhau cùng nhìn 1 đoạn</b> (như $BCDE$) → đường tròn đường kính là đoạn bị nhìn đó!

## Bài 30. Đa giác đều
### 1. Lý thuyết trọng tâm
- <b>Đa giác lồi</b> là đa giác luôn nằm về một phía của đường thẳng chứa bất kì cạnh nào của nó. Đa giác lồi có $n$ cạnh ($n \ge 3$) gọi là hình $n$-giác.
- <b>Đa giác đều</b> là đa giác lồi có <b>tất cả các cạnh bằng nhau</b> và <b>tất cả các góc bằng nhau</b>.
- Các đa giác đều quen thuộc: tam giác đều ($n = 3$), hình vuông ($n = 4$), ngũ giác đều ($n = 5$), lục giác đều ($n = 6$), bát giác đều ($n = 8$).
! Với đa giác đều $n$ cạnh:
! Tổng số đo các góc trong: $(n - 2) \cdot 180^\circ$.
! Số đo mỗi góc trong: $\alpha = \dfrac{(n - 2) \cdot 180^\circ}{n} = 180^\circ - \dfrac{360^\circ}{n}$.
- Mọi đa giác đều đều có một đường tròn ngoại tiếp (đi qua tất cả các đỉnh) và một đường tròn nội tiếp (tiếp xúc với tất cả các cạnh). Hai đường tròn này có <b>cùng tâm $O$</b>, gọi là <b>tâm của đa giác đều</b>.
- <b>Phép quay:</b>
- Cho điểm $O$ cố định và góc $\alpha$ ($0^\circ < \alpha < 360^\circ$). <b>Phép quay thuận chiều</b> (hoặc <b>ngược chiều</b>) tâm $O$ góc $\alpha$ biến điểm $O$ thành chính nó, và biến mỗi điểm $M \ne O$ thành điểm $M'$ sao cho $OM' = OM$ và tia $OM$ quay thuận chiều (hoặc ngược chiều) kim đồng hồ quanh $O$ một góc $\alpha$ đến trùng tia $OM'$.
- Quy ước: phép quay góc $0^\circ$ hoặc $360^\circ$ giữ nguyên mọi điểm.
! <b>Phép quay giữ nguyên đa giác đều $n$ cạnh tâm $O$:</b> Các phép quay thuận chiều (hoặc ngược chiều) tâm $O$ góc $\varphi = k \cdot \dfrac{360^\circ}{n}$ (với $k \in \{1; 2; \ldots; n\}$) biến đa giác đều $n$ cạnh thành chính nó.
| Đa giác đều | Số cạnh $n$ | Mỗi góc trong | Góc quay cơ bản $\dfrac{360^\circ}{n}$ | Các góc quay biến hình thành chính nó |
| Tam giác đều | 3 | $60^\circ$ | $120^\circ$ | $120^\circ;\ 240^\circ;\ 360^\circ$ |
| Hình vuông | 4 | $90^\circ$ | $90^\circ$ | $90^\circ;\ 180^\circ;\ 270^\circ;\ 360^\circ$ |
| Ngũ giác đều | 5 | $108^\circ$ | $72^\circ$ | $72^\circ;\ 144^\circ;\ 216^\circ;\ 288^\circ;\ 360^\circ$ |
| Lục giác đều | 6 | $120^\circ$ | $60^\circ$ | $60^\circ;\ 120^\circ;\ 180^\circ;\ 240^\circ;\ 300^\circ;\ 360^\circ$ |
### 2. Ví dụ minh hoạ
?? Tính tổng số đo các góc và số đo mỗi góc của: a) Ngũ giác đều; b) Bát giác đều ($n = 8$).
=> a) Ngũ giác đều có $n = 5$:
=> Tổng số đo các góc: $(5 - 2)\cdot 180^\circ = 3 \cdot 180^\circ = 540^\circ$.
=> Số đo mỗi góc: $\dfrac{540^\circ}{5} = 108^\circ$.
=> b) Bát giác đều có $n = 8$:
=> Tổng số đo các góc: $(8 - 2)\cdot 180^\circ = 6 \cdot 180^\circ = 1080^\circ$.
=> Số đo mỗi góc: $\dfrac{1080^\circ}{8} = 135^\circ$.
?? Cho lục giác đều $ABCDEF$ tâm $O$, nội tiếp đường tròn $(O; R)$ với $R = 6\text{ cm}$. Tính độ dài cạnh $AB$ và diện tích của lục giác đều đó.
=> Lục giác đều tâm $O$ chia đường tròn thành 6 cung bằng nhau, mỗi góc ở tâm $\widehat{AOB} = \dfrac{360^\circ}{6} = 60^\circ$.
=> Tam giác $OAB$ có $OA = OB = R = 6\text{ cm}$ và $\widehat{AOB} = 60^\circ$ nên $\triangle OAB$ là tam giác đều cạnh $6\text{ cm}$.
=> Suy ra cạnh của lục giác đều bằng đúng bán kính đường tròn ngoại tiếp: $AB = R = 6\text{ cm}$.
=> Diện tích một tam giác đều cạnh $6\text{ cm}$ là $S_{\triangle OAB} = \dfrac{6^2\sqrt{3}}{4} = 9\sqrt{3}\text{ (cm}^2)$.
=> Diện tích lục giác đều bằng tổng diện tích 6 tam giác đều bằng nhau: $S = 6 \cdot 9\sqrt{3} = 54\sqrt{3}\text{ (cm}^2)$.
?? Cho hình vuông $ABCD$ tâm $O$ (các đỉnh theo thứ tự ngược chiều kim đồng hồ). Tìm ảnh của đỉnh $A$ và cạnh $AB$ qua: a) Phép quay ngược chiều tâm $O$ góc $90^\circ$; b) Phép quay thuận chiều tâm $O$ góc $180^\circ$.
=> Hình vuông có góc quay cơ bản $\dfrac{360^\circ}{4} = 90^\circ$, các đỉnh xếp ngược chiều kim đồng hồ là $A \to B \to C \to D \to A$.
=> a) Quay ngược chiều $90^\circ$ quanh $O$: $A \mapsto B$, $B \mapsto C$, nên ảnh của đỉnh $A$ là $B$, ảnh của cạnh $AB$ là cạnh $BC$.
=> b) Quay thuận chiều $180^\circ$ quanh $O$ (quay 2 bước $90^\circ$): $A \mapsto C$, $B \mapsto D$, nên ảnh của đỉnh $A$ là $C$, ảnh của cạnh $AB$ là cạnh $CD$.
?? Tìm số cạnh $n$ của một đa giác đều, biết số đo mỗi góc trong của nó bằng $144^\circ$.
=> Áp dụng công thức mỗi góc trong của $n$-giác đều: $180^\circ - \dfrac{360^\circ}{n} = 144^\circ$.
=> $\dfrac{360^\circ}{n} = 180^\circ - 144^\circ = 36^\circ$.
=> $n = \dfrac{360^\circ}{36^\circ} = 10$. Vậy đó là thập giác đều (10 cạnh).
### 3. Lỗi hay gặp
x Cho rằng hình thoi (4 cạnh bằng nhau) hoặc hình chữ nhật (4 góc bằng nhau) là đa giác đều. Đa giác đều phải thoả mãn <b>cả hai điều kiện</b>: tất cả các cạnh bằng nhau VÀ tất cả các góc bằng nhau.
x Nhầm chiều quay thuận chiều kim đồng hồ với ngược chiều kim đồng hồ khi tìm ảnh của đỉnh qua phép quay.
x Nhầm công thức góc ở tâm $\dfrac{360^\circ}{n}$ với góc trong của đa giác đều $180^\circ - \dfrac{360^\circ}{n}$.
### 4. Mẹo nhớ
> Lục giác đều nội tiếp $(O; R)$ luôn có cạnh bằng đúng $R$ và ghép từ <b>6 tam giác đều</b> cạnh $R$.
> Tìm số cạnh $n$ khi biết góc trong $\alpha$: lấy góc ngoài $180^\circ - \alpha$, rồi chia $n = \dfrac{360^\circ}{180^\circ - \alpha}$ cực nhanh!

# Chương X. Một số hình khối trong thực tiễn
## Bài 31. Hình trụ và hình nón
### 1. Lý thuyết trọng tâm
- <b>1. Hình trụ:</b>
- Khi quay hình chữ nhật $ABCD$ một vòng quanh đường thẳng cố định chứa một cạnh (chẳng hạn cạnh $AB$), ta thu được một <b>hình trụ</b>.
- Hai đáy là hai hình tròn bằng nhau nằm trên hai mặt phẳng song song, bán kính đáy là $R$.
- Khoảng cách giữa hai đáy gọi là <b>chiều cao</b> $h$; mỗi đường sinh $l$ vuông góc với hai đáy và có độ dài bằng chiều cao ($l = h$).
! <b>Công thức hình trụ</b> (bán kính đáy $R$, chiều cao $h$):
! Diện tích xung quanh: $S_{xq} = 2\pi R h$
! Diện tích toàn phần: $S_{tp} = S_{xq} + 2S_{\text{đáy}} = 2\pi R h + 2\pi R^2 = 2\pi R(h + R)$
! Thể tích: $V = S_{\text{đáy}} \cdot h = \pi R^2 h$
- <b>2. Hình nón:</b>
- Khi quay tam giác vuông $AOC$ vuông tại $O$ một vòng quanh đường thẳng cố định chứa một cạnh góc vuông $OA$, ta thu được một <b>hình nón</b>.
- Đáy là hình tròn tâm $O$, bán kính $R = OC$; $A$ là <b>đỉnh</b>; $h = OA$ là <b>chiều cao</b>; $l = AC$ là <b>độ dài đường sinh</b>.
! <b>Hệ thức Pythagore của hình nón:</b> $l^2 = R^2 + h^2 \Rightarrow l = \sqrt{R^2 + h^2}$.
! <b>Công thức hình nón</b> (bán kính đáy $R$, chiều cao $h$, đường sinh $l$):
! Diện tích xung quanh: $S_{xq} = \pi R l$
! Diện tích toàn phần: $S_{tp} = S_{xq} + S_{\text{đáy}} = \pi R l + \pi R^2 = \pi R(l + R)$
! Thể tích: $V = \dfrac{1}{3} S_{\text{đáy}} \cdot h = \dfrac{1}{3} \pi R^2 h$
- <b>So sánh nhanh hình trụ và hình nón cùng bán kính đáy $R$ và chiều cao $h$:</b>
| Đại lượng | Hình trụ | Hình nón |
| Diện tích xung quanh | $2\pi R h$ | $\pi R l$ (với $l = \sqrt{R^2 + h^2}$) |
| Diện tích toàn phần | $2\pi R h + 2\pi R^2$ | $\pi R l + \pi R^2$ |
| Thể tích | $\pi R^2 h$ | $\dfrac{1}{3}\pi R^2 h$ (bằng $\dfrac{1}{3}$ hình trụ) |
### 2. Ví dụ minh hoạ
?? Một lon sữa hình trụ có đường kính đáy $10\text{ cm}$ và chiều cao $14\text{ cm}$. Tính diện tích giấy nhãn dán kín xung quanh lon và thể tích của lon sữa (lấy $\pi \approx 3{,}14$).
=> Bán kính đáy của lon sữa là: $R = \dfrac{10}{2} = 5\text{ (cm)}$.
=> Diện tích giấy nhãn dán xung quanh lon (diện tích xung quanh hình trụ):
=> $S_{xq} = 2\pi R h = 2 \cdot \pi \cdot 5 \cdot 14 = 140\pi \approx 140 \cdot 3{,}14 = 439{,}6\text{ (cm}^2)$.
=> Thể tích của lon sữa: $V = \pi R^2 h = \pi \cdot 5^2 \cdot 14 = 350\pi \approx 350 \cdot 3{,}14 = 1099\text{ (cm}^3)$.
?? Một chiếc nón lá có dạng hình nón với bán kính đáy $R = 20\text{ cm}$ và chiều cao $h = 15\text{ cm}$. Tính độ dài đường sinh $l$, diện tích xung quanh và thể tích của chiếc nón (viết kết quả theo $\pi$ và làm tròn đến hàng đơn vị với $\pi \approx 3{,}14$).
=> Độ dài đường sinh của hình nón: $l = \sqrt{R^2 + h^2} = \sqrt{20^2 + 15^2} = \sqrt{400 + 225} = \sqrt{625} = 25\text{ (cm)}$.
=> Diện tích xung quanh: $S_{xq} = \pi R l = \pi \cdot 20 \cdot 25 = 500\pi \approx 500 \cdot 3{,}14 = 1570\text{ (cm}^2)$.
=> Thể tích: $V = \dfrac{1}{3}\pi R^2 h = \dfrac{1}{3}\cdot \pi \cdot 20^2 \cdot 15 = 2000\pi \approx 2000 \cdot 3{,}14 = 6280\text{ (cm}^3)$.
?? Một bể nước hình trụ không có nắp đậy có bán kính đáy $R = 1{,}5\text{ m}$ và chiều cao $h = 2\text{ m}$. Người ta cần sơn toàn bộ mặt ngoài (gồm mặt xung quanh và mặt đáy dưới) của bể. Tính diện tích cần sơn (lấy $\pi \approx 3{,}14$).
=> Vì bể không có nắp nên diện tích cần sơn gồm diện tích xung quanh cộng với <b>một</b> mặt đáy:
=> $S = S_{xq} + S_{\text{đáy}} = 2\pi R h + \pi R^2$.
=> Thay $R = 1{,}5\text{ m}$ và $h = 2\text{ m}$: $S = 2\pi \cdot 1{,}5 \cdot 2 + \pi \cdot 1{,}5^2 = 6\pi + 2{,}25\pi = 8{,}25\pi$.
=> $S \approx 8{,}25 \cdot 3{,}14 = 25{,}905\text{ (m}^2)$.
?? Một hình nón có thể tích $V = 96\pi\text{ cm}^3$ và chiều cao $h = 8\text{ cm}$. Tính bán kính đáy $R$, đường sinh $l$ và diện tích toàn phần của hình nón đó.
=> Từ $V = \dfrac{1}{3}\pi R^2 h$, ta có: $96\pi = \dfrac{1}{3}\pi R^2 \cdot 8 \Rightarrow R^2 = \dfrac{96 \cdot 3}{8} = 36 \Rightarrow R = 6\text{ (cm)}$.
=> Độ dài đường sinh: $l = \sqrt{R^2 + h^2} = \sqrt{6^2 + 8^2} = \sqrt{100} = 10\text{ (cm)}$.
=> Diện tích toàn phần: $S_{tp} = \pi R l + \pi R^2 = \pi \cdot 6 \cdot 10 + \pi \cdot 6^2 = 60\pi + 36\pi = 96\pi\text{ (cm}^2)$.
### 3. Lỗi hay gặp
x Nhầm <b>đường kính</b> $d$ với <b>bán kính</b> $R$ rồi thay thẳng $d$ vào công thức (phải chia đôi: $R = \dfrac{d}{2}$).
x Dùng chiều cao $h$ thay cho đường sinh $l$ khi tính $S_{xq}$ hình nón (hoặc ngược lại, dùng $l$ thay cho $h$ khi tính thể tích $V$ hình nón).
x Quên hệ số $\dfrac{1}{3}$ trong công thức thể tích hình nón $V = \dfrac{1}{3}\pi R^2 h$.
x Trong bài toán thực tế (cốc, bể không nắp, nón lá) lại cộng đủ 2 đáy cho hình trụ hoặc cộng thêm đáy cho nón lá.
### 4. Mẹo nhớ
> Hình nón có đầu nhọn nên thể tích có $\dfrac{1}{3}$: $V_{\text{nón}} = \dfrac{1}{3} V_{\text{trụ}}$ (khi cùng đáy, cùng chiều cao).
> Hình nón luôn có tam giác vuông $(R,\ h,\ l)$ với $l$ là cạnh huyền: tính $S_{xq}$ dùng <b>đường sinh $l$</b>, tính $V$ dùng <b>chiều cao $h$</b>!

## Bài 32. Hình cầu
### 1. Lý thuyết trọng tâm
- <b>Khái niệm:</b> Khi quay nửa hình tròn tâm $O$, bán kính $R$ một vòng quanh đường kính $AB$ cố định, ta thu được một <b>hình cầu</b> tâm $O$, bán kính $R$. Nửa đường tròn khi quay tạo nên <b>mặt cầu</b> tâm $O$, bán kính $R$.
- Điểm $O$ là <b>tâm</b>, $R$ là <b>bán kính</b>, $d = 2R$ là <b>đường kính</b> của hình cầu.
- <b>Cắt hình cầu bởi một mặt phẳng:</b>
- Khi cắt hình cầu bởi một mặt phẳng, phần mặt phẳng nằm trong hình cầu (mặt cắt) luôn là một <b>hình tròn</b>.
- Khi cắt mặt cầu bởi một mặt phẳng, giao tuyến là một <b>đường tròn</b>.
- Nếu mặt phẳng đi qua tâm $O$ của hình cầu thì mặt cắt là hình tròn có bán kính lớn nhất bằng đúng $R$, gọi là <b>hình tròn lớn</b> (đường tròn giao tuyến là đường tròn lớn).
! <b>Công thức hình cầu</b> (bán kính $R$, đường kính $d = 2R$):
! Diện tích mặt cầu: $S = 4\pi R^2 = \pi d^2$
! Thể tích hình cầu: $V = \dfrac{4}{3}\pi R^3 = \dfrac{1}{6}\pi d^3$
- Nhận xét: Diện tích mặt cầu bằng <b>4 lần</b> diện tích hình tròn lớn ($\pi R^2$) của hình cầu đó.
- Khi bán kính $R$ tăng lên $k$ lần thì diện tích mặt cầu tăng $k^2$ lần, còn thể tích hình cầu tăng $k^3$ lần.
### 2. Ví dụ minh hoạ
?? Một quả bóng đá có dạng hình cầu với đường kính $d = 22\text{ cm}$. Tính diện tích bề mặt và thể tích của quả bóng đá đó (lấy $\pi \approx 3{,}14$, làm tròn kết quả đến hàng đơn vị).
=> Bán kính quả bóng: $R = \dfrac{22}{2} = 11\text{ (cm)}$.
=> Diện tích mặt cầu: $S = 4\pi R^2 = 4 \cdot \pi \cdot 11^2 = 484\pi \approx 484 \cdot 3{,}14 = 1519{,}76 \approx 1520\text{ (cm}^2)$.
=> Thể tích hình cầu: $V = \dfrac{4}{3}\pi R^3 = \dfrac{4}{3} \cdot \pi \cdot 11^3 = \dfrac{5324\pi}{3} \approx \dfrac{5324 \cdot 3{,}14}{3} \approx 5572\text{ (cm}^3)$.
?? Một hình cầu có diện tích mặt cầu là $S = 100\pi\text{ cm}^2$. Tính bán kính $R$ và thể tích $V$ của hình cầu đó.
=> Từ $S = 4\pi R^2$, ta có: $4\pi R^2 = 100\pi \Rightarrow R^2 = 25 \Rightarrow R = 5\text{ (cm)}$.
=> Thể tích hình cầu là: $V = \dfrac{4}{3}\pi R^3 = \dfrac{4}{3}\pi \cdot 5^3 = \dfrac{500\pi}{3}\text{ (cm}^3)$.
?? Một viên bi sắt hình cầu có bán kính $r = 3\text{ cm}$ được thả chìm hoàn toàn vào một cốc hình trụ đang đựng nước có bán kính đáy $R = 6\text{ cm}$ (nước không tràn ra ngoài). Hỏi mực nước trong cốc dâng lên thêm bao nhiêu xăng-ti-mét?
=> Thể tích viên bi hình cầu là: $V_{\text{bi}} = \dfrac{4}{3}\pi r^3 = \dfrac{4}{3}\pi \cdot 3^3 = 36\pi\text{ (cm}^3)$.
=> Phần nước dâng lên có dạng một hình trụ có bán kính đáy $R = 6\text{ cm}$ và chiều cao $\Delta h$ (chính là độ cao mực nước dâng thêm).
=> Thể tích phần nước dâng lên bằng thể tích viên bi: $\pi R^2 \cdot \Delta h = V_{\text{bi}}$.
=> $\pi \cdot 6^2 \cdot \Delta h = 36\pi \Rightarrow 36\pi \cdot \Delta h = 36\pi \Rightarrow \Delta h = 1\text{ (cm)}$.
=> Vậy mực nước trong cốc dâng lên thêm $1\text{ cm}$.
?? Một hộp đựng 3 quả bóng tennis hình cầu xếp khít theo chiều dọc vào một ống hình trụ (bóng chạm thành ống và chạm hai đáy ống). Biết mỗi quả bóng có bán kính $R = 3{,}3\text{ cm}$. Tính tỉ số giữa tổng thể tích 3 quả bóng và thể tích ống hình trụ.
=> Ống hình trụ có bán kính đáy bằng bán kính bóng là $R$, và chiều cao chứa vừa khít 3 quả bóng nên $h = 3 \cdot (2R) = 6R$.
=> Tổng thể tích 3 quả bóng: $V_{\text{bóng}} = 3 \cdot \dfrac{4}{3}\pi R^3 = 4\pi R^3$.
=> Thể tích ống hình trụ: $V_{\text{trụ}} = \pi R^2 h = \pi R^2 \cdot 6R = 6\pi R^3$.
=> Tỉ số thể tích là: $\dfrac{V_{\text{bóng}}}{V_{\text{trụ}}} = \dfrac{4\pi R^3}{6\pi R^3} = \dfrac{2}{3}$ (không phụ thuộc vào $R$, tức chiếm khoảng $66{,}7\%$ thể tích ống).
### 3. Lỗi hay gặp
x Nhầm số mũ trong hai công thức: diện tích mặt cầu dùng $R^2$ ($S = 4\pi R^2$), thể tích hình cầu dùng $R^3$ ($V = \dfrac{4}{3}\pi R^3$).
x Quên hệ số $\dfrac{4}{3}$ trong thể tích hình cầu (nhầm thành $4\pi R^3$ hoặc $\dfrac{1}{3}\pi R^3$).
x Nhầm bán kính $R$ với đường kính $d$ khi thay vào $4\pi R^2$ và $\dfrac{4}{3}\pi R^3$.
### 4. Mẹo nhớ
> Diện tích mặt cầu: $S = 4\pi R^2$ (bằng đúng 4 hình tròn lớn); Thể tích hình cầu: $V = \dfrac{4}{3}\pi R^3$ (mũ 3 đi với chia 3!).
> Hình cầu nội tiếp hình trụ ($h = 2R$) luôn chiếm đúng $\dfrac{2}{3}$ thể tích hình trụ!
`});
