(window.DETAIL_SRC = window.DETAIL_SRC || []).push({
  key: '8|Toán',
  order: 2,
  text: String.raw`
# Chương IV. Định lí Thalès
## Bài 15. Định lí Thalès trong tam giác
### 1. Lý thuyết trọng tâm
- <b>Tỉ số của hai đoạn thẳng</b> là tỉ số độ dài của chúng theo <b>cùng một đơn vị đo</b>.
! Tỉ số của hai đoạn thẳng $AB$ và $CD$ kí hiệu là $\dfrac{AB}{CD}$ (không phụ thuộc vào cách chọn đơn vị đo, miễn là đo cùng đơn vị).
- <b>Đoạn thẳng tỉ lệ:</b> Hai đoạn thẳng $AB$ và $CD$ gọi là <b>tỉ lệ</b> với hai đoạn thẳng $A'B'$ và $C'D'$ nếu có tỉ lệ thức:
! $\dfrac{AB}{CD} = \dfrac{A'B'}{C'D'}$ hay $\dfrac{AB}{A'B'} = \dfrac{CD}{C'D'}$
- <b>Định lí Thalès (thuận):</b> Nếu một đường thẳng song song với một cạnh của tam giác và cắt hai cạnh còn lại thì nó định ra trên hai cạnh đó những đoạn thẳng tương ứng tỉ lệ.
! Trong $\triangle ABC$, nếu $B'C' \parallel BC$ ($B' \in AB,\ C' \in AC$) thì: $\dfrac{AB'}{AB} = \dfrac{AC'}{AC}; \quad \dfrac{AB'}{B'B} = \dfrac{AC'}{C'C}; \quad \dfrac{B'B}{AB} = \dfrac{C'C}{AC}$.
- <b>Định lí Thalès đảo:</b> Nếu một đường thẳng cắt hai cạnh của một tam giác và định ra trên hai cạnh này những đoạn thẳng tương ứng tỉ lệ thì đường thẳng đó song song với cạnh còn lại của tam giác.
! Trong $\triangle ABC$ ($B' \in AB,\ C' \in AC$): nếu $\dfrac{AB'}{AB} = \dfrac{AC'}{AC}$ (hoặc $\dfrac{AB'}{B'B} = \dfrac{AC'}{C'C}$ hoặc $\dfrac{B'B}{AB} = \dfrac{C'C}{AC}$) thì $B'C' \parallel BC$.
| Chiều định lí | Giả thiết (trong $\triangle ABC$, $B'\in AB,\ C'\in AC$) | Kết luận | Công dụng chính |
| Thalès thuận | $B'C' \parallel BC$ | $\dfrac{AB'}{AB} = \dfrac{AC'}{AC}$ (và các tỉ lệ tương ứng) | Tính độ dài đoạn thẳng, chứng minh tỉ lệ thức |
| Thalès đảo | $\dfrac{AB'}{B'B} = \dfrac{AC'}{C'C}$ (hoặc $\dfrac{AB'}{AB} = \dfrac{AC'}{AC}$) | $B'C' \parallel BC$ | Chứng minh hai đường thẳng song song |
- <b>Chú ý (Hệ quả mở rộng hay dùng):</b> Khi $B'C' \parallel BC$ ($B' \in AB,\ C' \in AC$), ta còn có tỉ số hai đoạn song song bằng tỉ số hai cạnh tương ứng từ đỉnh $A$: $\dfrac{AB'}{AB} = \dfrac{AC'}{AC} = \dfrac{B'C'}{BC}$.
### 2. Ví dụ minh hoạ
?? Tính tỉ số của hai đoạn thẳng $AB = 15\text{ cm}$ và $CD = 0{,}6\text{ m}$.
=> Đổi về cùng đơn vị xăng-ti-mét: $CD = 0{,}6\text{ m} = 60\text{ cm}$.
=> Tỉ số của hai đoạn thẳng là: $\dfrac{AB}{CD} = \dfrac{15}{60} = \dfrac{1}{4}$.
?? Cho $\triangle ABC$, đường thẳng $d$ song song với $BC$ cắt $AB$ tại $M$, cắt $AC$ tại $N$. Biết $AM = 4\text{ cm}$, $MB = 6\text{ cm}$, $AN = 5\text{ cm}$. Tính độ dài $NC$ và $AC$.
=> Vì $MN \parallel BC$ ($M \in AB,\ N \in AC$), theo định lí Thalès trong $\triangle ABC$ ta có:
=> $\dfrac{AM}{MB} = \dfrac{AN}{NC} \Rightarrow \dfrac{4}{6} = \dfrac{5}{NC}$.
=> Suy ra $NC = \dfrac{6 \cdot 5}{4} = \dfrac{30}{4} = 7{,}5\text{ (cm)}$.
=> Độ dài đoạn $AC = AN + NC = 5 + 7{,}5 = 12{,}5\text{ (cm)}$.
?? Cho $\triangle ABC$ có $AB = 12\text{ cm}$, $AC = 18\text{ cm}$. Trên cạnh $AB$ lấy điểm $D$ sao cho $AD = 4\text{ cm}$; trên cạnh $AC$ lấy điểm $E$ sao cho $AE = 6\text{ cm}$. Chứng minh $DE \parallel BC$.
=> Ta tính các tỉ số tương ứng trên hai cạnh $AB$ và $AC$:
=> $\dfrac{AD}{AB} = \dfrac{4}{12} = \dfrac{1}{3}$ và $\dfrac{AE}{AC} = \dfrac{6}{18} = \dfrac{1}{3}$.
=> Do đó $\dfrac{AD}{AB} = \dfrac{AE}{AC} \left(= \dfrac{1}{3}\right)$.
=> Theo định lí Thalès đảo trong $\triangle ABC$, suy ra $DE \parallel BC$.
?? Để đo gián tiếp chiều rộng $BC$ của một khúc sông (hình $\triangle ABC$ có $D \in AB,\ E \in AC$ và $DE \parallel BC$), người ta đo được $AD = 20\text{ m}$, $DB = 30\text{ m}$, $DE = 16\text{ m}$. Tính chiều rộng $BC$ của khúc sông.
=> Độ dài $AB = AD + DB = 20 + 30 = 50\text{ (m)}$.
=> Vì $DE \parallel BC$, theo hệ quả định lí Thalès trong $\triangle ABC$:
=> $\dfrac{AD}{AB} = \dfrac{DE}{BC} \Rightarrow \dfrac{20}{50} = \dfrac{16}{BC}$.
=> Suy ra $BC = \dfrac{50 \cdot 16}{20} = 40\text{ (m)}$. Vậy khúc sông rộng $40\text{ m}$.
### 3. Lỗi hay gặp
x Quên đổi hai đoạn thẳng về cùng đơn vị đo trước khi lập tỉ số (VD: lấy $15 : 0{,}6$ thay vì $15 : 60$).
x Lập tỉ số sai vị trí tương ứng, ví dụ viết nhầm $\dfrac{AB'}{AB} = \dfrac{AC'}{C'C}$ (một bên là "phần trên / cả cạnh", bên kia lại là "phần trên / phần dưới").
x Áp dụng nhầm tỉ số $\dfrac{B'C'}{BC} = \dfrac{AB'}{B'B}$: đoạn song song $B'C'$ phải ghép với tỉ số "phần trên / cả cạnh" $\dfrac{AB'}{AB}$, KHÔNG phải $\dfrac{AB'}{B'B}$.
### 4. Mẹo nhớ
> Thalès: <b>song song → tỉ lệ</b> (thuận); <b>tỉ lệ → song song</b> (đảo).
> Lập tỉ số theo cặp đối xứng hai bên: "trên/dưới = trên/dưới", "trên/cả = trên/cả = song song/đáy".

## Bài 16. Đường trung bình của tam giác
### 1. Lý thuyết trọng tâm
- <b>Định nghĩa:</b> Đường trung bình của tam giác là đoạn thẳng nối <b>trung điểm hai cạnh</b> của tam giác.
- Mỗi tam giác có <b>ba</b> đường trung bình.
! <b>Tính chất đường trung bình:</b> Đường trung bình của tam giác thì <b>song song với cạnh thứ ba</b> và bằng <b>nửa cạnh ấy</b>.
! Trong $\triangle ABC$, nếu $D$ là trung điểm $AB$ và $E$ là trung điểm $AC$ thì: $DE \parallel BC$ và $DE = \dfrac{1}{2}BC$.
- <b>Chú ý (Nhận biết trung điểm từ đường song song):</b> Đường thẳng đi qua trung điểm một cạnh của tam giác và song song với cạnh thứ hai thì đi qua trung điểm cạnh thứ ba.
| Điều kiện đã biết (trong $\triangle ABC$) | Kết luận |
| $D$ là trung điểm $AB$, $E$ là trung điểm $AC$ | $DE$ là đường trung bình $\Rightarrow DE \parallel BC$ và $DE = \dfrac{1}{2}BC$ |
| $D$ là trung điểm $AB$, $DE \parallel BC$ ($E \in AC$) | $E$ là trung điểm $AC$ (và $DE = \dfrac{1}{2}BC$) |
- <b>Ứng dụng nổi bật:</b> Đường trung bình giúp chứng minh hai đường thẳng song song, tính độ dài đoạn thẳng (gấp đôi hoặc bằng một nửa), chứng minh ba điểm thẳng hàng hoặc chứng minh trung điểm.
### 2. Ví dụ minh hoạ
?? Cho $\triangle ABC$ có $BC = 14\text{ cm}$. Gọi $M, N$ lần lượt là trung điểm của $AB$ và $AC$. Tính độ dài $MN$.
=> Trong $\triangle ABC$, $M$ là trung điểm $AB$ và $N$ là trung điểm $AC$ nên $MN$ là đường trung bình của $\triangle ABC$.
=> Theo tính chất đường trung bình: $MN = \dfrac{1}{2}BC = \dfrac{1}{2} \cdot 14 = 7\text{ (cm)}$.
?? Cho $\triangle ABC$ có chu vi bằng $36\text{ cm}$. Gọi $D, E, F$ lần lượt là trung điểm của các cạnh $BC, CA, AB$. Tính chu vi $\triangle DEF$.
=> Vì $F, E$ là trung điểm của $AB, AC$ nên $EF$ là đường trung bình của $\triangle ABC \Rightarrow EF = \dfrac{1}{2}BC$.
=> Tương tự: $FD = \dfrac{1}{2}AC$ và $DE = \dfrac{1}{2}AB$.
=> Chu vi $\triangle DEF$ là: $DE + EF + FD = \dfrac{1}{2}(AB + BC + CA) = \dfrac{1}{2} \cdot 36 = 18\text{ (cm)}$.
?? Cho tứ giác $ABCD$ bất kì. Gọi $M, N, P, Q$ lần lượt là trung điểm của các cạnh $AB, BC, CD, DA$. Chứng minh tứ giác $MNPQ$ là hình bình hành.
=> Xét $\triangle ABC$ có $M, N$ lần lượt là trung điểm của $AB, BC$ nên $MN$ là đường trung bình của $\triangle ABC$.
=> Suy ra $MN \parallel AC$ và $MN = \dfrac{1}{2}AC$ (1).
=> Xét $\triangle ADC$ có $Q, P$ lần lượt là trung điểm của $AD, DC$ nên $QP$ là đường trung bình của $\triangle ADC$.
=> Suy ra $QP \parallel AC$ và $QP = \dfrac{1}{2}AC$ (2).
=> Từ (1) và (2) suy ra $MN \parallel QP$ và $MN = QP$. Vậy tứ giác $MNPQ$ là hình bình hành.
?? Cho $\triangle ABC$, lấy $M$ là trung điểm của $AB$. Qua $M$ kẻ đường thẳng song song với $BC$ cắt $AC$ tại $N$. Biết $AN = 6{,}5\text{ cm}$. Tính $AC$.
=> Trong $\triangle ABC$, đường thẳng qua trung điểm $M$ của $AB$ và song song với $BC$ cắt $AC$ tại $N$ nên $N$ là trung điểm của $AC$.
=> Do đó $AC = 2 \cdot AN = 2 \cdot 6{,}5 = 13\text{ (cm)}$.
### 3. Lỗi hay gặp
x Nhầm lẫn <b>đường trung bình</b> với <b>đường trung tuyến</b>: đường trung tuyến nối đỉnh với trung điểm cạnh đối diện; đường trung bình nối trung điểm của hai cạnh.
x Quên kiểm tra đủ <b>hai trung điểm</b> (hoặc 1 trung điểm + 1 quan hệ song song) trước khi kết luận $DE = \dfrac{1}{2}BC$.
### 4. Mẹo nhớ
> <b>2 trung điểm → song song và bằng nửa đáy</b>.
> <b>1 trung điểm + song song → trung điểm còn lại</b>.

## Bài 17. Tính chất đường phân giác của tam giác
### 1. Lý thuyết trọng tâm
- <b>Định lí (Tính chất đường phân giác của tam giác):</b> Trong một tam giác, đường phân giác của một góc chia cạnh đối diện thành hai đoạn thẳng tỉ lệ với hai cạnh kề hai đoạn ấy.
! Trong $\triangle ABC$, nếu $AD$ là tia phân giác của $\widehat{BAC}$ ($D \in BC$) thì: $\dfrac{DB}{DC} = \dfrac{AB}{AC}$ hay $\dfrac{DB}{AB} = \dfrac{DC}{AC}$.
- <b>Chú ý (Đường phân giác góc ngoài):</b> Định lí vẫn đúng đối với tia phân giác của góc ngoài của tam giác. Nếu $AE$ là tia phân giác của góc ngoài tại đỉnh $A$ cắt đường thẳng $BC$ tại $E$ ($AB \ne AC$) thì:
! $\dfrac{EB}{EC} = \dfrac{AB}{AC}$
- <b>Ứng dụng tính độ dài đoạn thẳng khi biết tổng $BC$:</b> Từ $\dfrac{DB}{AB} = \dfrac{DC}{AC}$, áp dụng tính chất dãy tỉ số bằng nhau:
! $\dfrac{DB}{AB} = \dfrac{DC}{AC} = \dfrac{DB + DC}{AB + AC} = \dfrac{BC}{AB + AC}$
- <b>Chiều đảo (mở rộng nhận biết):</b> Trong $\triangle ABC$, nếu điểm $D$ nằm trên đoạn thẳng $BC$ thoả mãn $\dfrac{DB}{DC} = \dfrac{AB}{AC}$ thì $AD$ là tia phân giác của $\widehat{BAC}$.
### 2. Ví dụ minh hoạ
?? Cho $\triangle ABC$ có $AB = 6\text{ cm}$, $AC = 9\text{ cm}$. Tia phân giác của $\widehat{A}$ cắt $BC$ tại $D$. Biết $DB = 4\text{ cm}$, tính $DC$ và $BC$.
=> Vì $AD$ là đường phân giác của $\triangle ABC$, theo tính chất đường phân giác ta có:
=> $\dfrac{DB}{DC} = \dfrac{AB}{AC} \Rightarrow \dfrac{4}{DC} = \dfrac{6}{9} = \dfrac{2}{3}$.
=> Suy ra $DC = \dfrac{4 \cdot 3}{2} = 6\text{ (cm)}$.
=> Độ dài $BC = DB + DC = 4 + 6 = 10\text{ (cm)}$.
?? Cho $\triangle ABC$ có $AB = 12\text{ cm}$, $AC = 20\text{ cm}$, $BC = 28\text{ cm}$. Đường phân giác góc $A$ cắt $BC$ tại $D$. Tính độ dài $DB$ và $DC$.
=> Vì $AD$ là đường phân giác của $\triangle ABC$ nên $\dfrac{DB}{AB} = \dfrac{DC}{AC} \Rightarrow \dfrac{DB}{12} = \dfrac{DC}{20}$.
=> Áp dụng tính chất dãy tỉ số bằng nhau:
=> $\dfrac{DB}{12} = \dfrac{DC}{20} = \dfrac{DB + DC}{12 + 20} = \dfrac{BC}{32} = \dfrac{28}{32} = \dfrac{7}{8}$.
=> Suy ra $DB = 12 \cdot \dfrac{7}{8} = 10{,}5\text{ (cm)}$ và $DC = 20 \cdot \dfrac{7}{8} = 17{,}5\text{ (cm)}$.
?? Cho $\triangle ABC$ có $AB = 15\text{ cm}$, $AC = 20\text{ cm}$, $BC = 25\text{ cm}$. Đường phân giác của $\widehat{BAC}$ cắt $BC$ tại $D$. Qua $D$ kẻ đường thẳng song song với $AB$ cắt $AC$ tại $E$. Tính tỉ số $\dfrac{AE}{EC}$.
=> Vì $AD$ là đường phân giác của $\triangle ABC$ nên $\dfrac{DB}{DC} = \dfrac{AB}{AC} = \dfrac{15}{20} = \dfrac{3}{4}$.
=> Vì $DE \parallel AB$ ($D \in BC,\ E \in AC$), theo định lí Thalès trong $\triangle ABC$ ta có:
=> $\dfrac{AE}{EC} = \dfrac{BD}{DC} = \dfrac{3}{4}$.
?? Cho $\triangle ABC$ có $AD$ là đường phân giác trong, $AE$ là đường phân giác ngoài tại đỉnh $A$ ($D, E \in BC$). Biết $AB = 6\text{ cm}$, $AC = 10\text{ cm}$, $BC = 8\text{ cm}$. Tính $EB$.
=> Vì $AE$ là phân giác ngoài tại $A$ nên $\dfrac{EB}{EC} = \dfrac{AB}{AC} = \dfrac{6}{10} = \dfrac{3}{5}$.
=> Do $AB < AC$ nên $EB < EC$, suy ra $B$ nằm giữa $E$ và $C$, tức là $EC - EB = BC = 8\text{ (cm)}$.
=> Từ $\dfrac{EB}{3} = \dfrac{EC}{5} = \dfrac{EC - EB}{5 - 3} = \dfrac{8}{2} = 4$.
=> Suy ra $EB = 3 \cdot 4 = 12\text{ (cm)}$.
### 3. Lỗi hay gặp
x Viết ngược cặp cạnh kề: viết $\dfrac{DB}{DC} = \dfrac{AC}{AB}$ thay vì $\dfrac{DB}{DC} = \dfrac{AB}{AC}$ (đoạn $DB$ kề với $AB$, đoạn $DC$ kề với $AC$).
x Nhầm lẫn chân đường phân giác $D$ với trung điểm $M$ của $BC$ (chỉ khi $\triangle ABC$ cân tại $A$ thì $DB = DC$).
### 4. Mẹo nhớ
> Phân giác từ đỉnh $A$: <b>"B đi với B, C đi với C"</b> — $\dfrac{DB}{AB} = \dfrac{DC}{AC}$.
> Khi đề cho sẵn tổng cạnh đáy $BC$, dùng ngay <b>dãy tỉ số bằng nhau</b> để tìm cả $DB$ và $DC$ trong một bước.

# Chương V. Dữ liệu và biểu đồ
## Bài 18. Thu thập và phân loại dữ liệu
### 1. Lý thuyết trọng tâm
- <b>Các phương pháp thu thập dữ liệu:</b>
- <b>Thu thập trực tiếp:</b> quan sát, làm thí nghiệm, lập phiếu hỏi (khảo sát), phỏng vấn.
- <b>Thu thập gián tiếp:</b> lấy từ các nguồn có sẵn như sách, báo, trang web uy tín, báo cáo thống kê (Tổng cục Thống kê...).
- <b>Phân loại dữ liệu:</b> Dữ liệu được chia thành 2 loại lớn:
! <b>Dữ liệu là số (số liệu)</b> và <b>dữ liệu không là số</b>.
| Loại dữ liệu | Phân nhóm chi tiết | Ví dụ minh hoạ |
| Dữ liệu là số (số liệu) | <b>Số liệu rời rạc:</b> nhận hữu hạn giá trị hoặc đếm được (thường là số nguyên) | Số học sinh trong lớp, số bàn thắng, cỡ giày |
| Dữ liệu là số (số liệu) | <b>Số liệu liên tục:</b> có thể nhận mọi giá trị trong một khoảng nào đó (thường đo đạc) | Chiều cao (cm), cân nặng (kg), nhiệt độ ($^\circ\text{C}$), thời gian chạy (giây) |
| Dữ liệu không là số | <b>Có thể sắp thứ tự</b> | Mức độ hài lòng (Rất hài lòng, Hài lòng, Bình thường, Không hài lòng); xếp loại học lực (Tốt, Khá, Đạt, Chưa đạt) |
| Dữ liệu không là số | <b>Không thể sắp thứ tự</b> | Tên các tỉnh thành, màu sắc yêu thích, môn thể thao yêu thích |
- <b>Tính hợp lí của dữ liệu:</b> Dữ liệu thu thập được cần đảm bảo tính hợp lí: đúng định dạng, nằm trong phạm vi thực tế, phù hợp với tiêu chí thống kê (ví dụ: số học sinh không thể là số âm hay số thập phân; tỉ lệ phần trăm tổng cộng của biểu đồ tròn phải bằng $100\%$).
- <b>Tính đại diện của mẫu dữ liệu:</b> Khi khảo sát một nhóm nhỏ (mẫu) để suy ra cho cả tập lớn (tổng thể), mẫu phải mang tính đại diện, không thiên lệch về một nhóm đối tượng cụ thể.
### 2. Ví dụ minh hoạ
?? Hãy đề xuất phương pháp thu thập dữ liệu phù hợp cho mỗi trường hợp sau: a) Biết môn thể thao yêu thích của học sinh lớp 8A; b) Biết dân số Việt Nam năm 2023; c) Biết thời gian nảy mầm của hạt đậu xanh.
=> a) <b>Thu thập trực tiếp</b> bằng cách phát phiếu khảo sát hoặc phỏng vấn học sinh lớp 8A.
=> b) <b>Thu thập gián tiếp</b> bằng cách tra cứu trên cổng thông tin của Tổng cục Thống kê.
=> c) <b>Thu thập trực tiếp</b> bằng cách làm thí nghiệm gieo hạt và quan sát ghi chép hằng ngày.
?? Phân loại các dãy dữ liệu sau (số liệu rời rạc, số liệu liên tục, dữ liệu không là số có sắp thứ tự, hay không sắp thứ tự): a) Chiều cao của 5 bạn: $152{,}5;\ 158;\ 160{,}2;\ 155;\ 161\text{ (cm)}$; b) Số quyển sách đọc trong tháng: $2;\ 0;\ 5;\ 3;\ 1$; c) Đánh giá chất lượng dịch vụ: Rất tốt, Tốt, Trung bình, Kém; d) Tên các loại trái cây: Xoài, Cam, Ổi, Nhãn.
=> a) <b>Số liệu liên tục</b> (kết quả đo chiều cao, có thể nhận mọi giá trị trong một khoảng).
=> b) <b>Số liệu rời rạc</b> (kết quả đếm số lượng, chỉ nhận giá trị nguyên không âm).
=> c) <b>Dữ liệu không là số, có thể sắp thứ tự</b> (từ mức cao đến mức thấp).
=> d) <b>Dữ liệu không là số, không thể sắp thứ tự</b>.
?? Bảng thống kê tỉ lệ phần trăm các loại sách trong thư viện ghi: Sách giáo khoa $45\%$, Sách tham khảo $35\%$, Truyện thiếu nhi $25\%$. Dữ liệu này có hợp lí không? Vì sao?
=> Tính tổng tỉ lệ phần trăm: $45\% + 35\% + 25\% = 105\% \ne 100\%$.
=> Vậy dữ liệu trên <b>không hợp lí</b> vì tổng tỉ lệ phần trăm của tất cả các thành phần vượt quá $100\%$.
?? Để khảo sát mức độ yêu thích môn Toán của học sinh toàn trường, bạn Nam chỉ phỏng vấn các bạn trong đội tuyển học sinh giỏi Toán. Mẫu dữ liệu này có đảm bảo tính đại diện không?
=> <b>Không đảm bảo tính đại diện</b>, vì học sinh trong đội tuyển Toán vốn đã rất yêu thích môn Toán, kết quả khảo sát sẽ bị thiên lệch cao hơn thực tế của toàn trường.
=> Cách khắc phục: chọn ngẫu nhiên học sinh từ tất cả các lớp ở các khối.
### 3. Lỗi hay gặp
x Nhầm lẫn giữa <b>số liệu rời rạc</b> và <b>số liệu liên tục</b>: cứ thấy số nguyên như $160\text{ cm}$ là kết luận rời rạc. Thực chất chiều cao là đại lượng đo được nên vẫn là <b>số liệu liên tục</b> (dù ta làm tròn đến số nguyên).
x Bỏ qua bước kiểm tra tính hợp lí của bảng dữ liệu (ví dụ tổng số phần tử không khớp với sĩ số lớp, hoặc xuất hiện giá trị vô lí như tuổi học sinh lớp 8 là $35$).
### 4. Mẹo nhớ
> <b>Đếm được → rời rạc</b>; <b>Đo đạc được</b> (dài, nặng, giờ, độ) <b>→ liên tục</b>.
> Muốn kiểm tra tính đại diện, hãy hỏi: "Nhóm được hỏi có bị thiên lệch về một phía không?"

## Bài 19. Biểu diễn dữ liệu bằng bảng, biểu đồ
### 1. Lý thuyết trọng tâm
- Mỗi loại biểu đồ có mục đích sử dụng riêng; cần chọn loại biểu đồ phù hợp với bản chất dữ liệu và mục tiêu trình bày:
| Loại biểu đồ | Mục đích sử dụng chính | Lưu ý khi vẽ / đọc |
| <b>Biểu đồ tranh</b> | Minh hoạ trực quan, sinh động cho số liệu đơn giản | Phải có chú giải giá trị mỗi biểu tượng |
| <b>Biểu đồ cột</b> | So sánh số liệu giữa các đối tượng (nhóm) khác nhau | Các cột rộng bằng nhau, cách đều nhau; trục đứng thường bắt đầu từ 0 |
| <b>Biểu đồ cột kép</b> | So sánh trực tiếp <b>hai nhóm dữ liệu</b> trên cùng các đối tượng | Có chú giải màu sắc phân biệt 2 nhóm |
| <b>Biểu đồ đoạn thẳng</b> | Biểu diễn <b>xu hướng thay đổi</b> của một đại lượng theo <b>thời gian</b> | Trục ngang là các mốc thời gian liên tiếp |
| <b>Biểu đồ hình quạt tròn</b> | Biểu diễn <b>tỉ lệ phần trăm</b> (cơ cấu) của từng thành phần so với toàn thể | Tổng các tỉ lệ bằng $100\%$; góc ở tâm $= \dfrac{\text{tỉ lệ}\%}{100\%} \cdot 360^\circ$ |
! Công thức chuyển đổi giữa <b>số lượng ($n_i$)</b>, <b>tỉ lệ phần trăm ($p_i\%$)</b> và <b>góc ở tâm ($\alpha_i$)</b> trong biểu đồ hình quạt tròn (tổng số liệu là $N$):
! $p_i\% = \dfrac{n_i}{N} \cdot 100\% \qquad\text{và}\qquad \alpha_i = \dfrac{n_i}{N} \cdot 360^\circ = \dfrac{p_i}{100} \cdot 360^\circ$
- <b>Chuyển đổi giữa bảng thống kê và biểu đồ:</b> Từ bảng thống kê ta vẽ được biểu đồ phù hợp; ngược lại, từ biểu đồ ta đọc được các giá trị để lập lại bảng thống kê.
- <b>Lưu ý:</b> Cùng một bộ dữ liệu có thể biểu diễn bằng nhiều dạng biểu đồ khác nhau, nhưng mỗi dạng sẽ làm nổi bật một khía cạnh khác nhau (số lượng tuyệt đối hay tỉ lệ phần trăm, so sánh hay xu hướng).
### 2. Ví dụ minh hoạ
?? Hãy chọn loại biểu đồ thích hợp nhất cho mỗi yêu cầu sau: a) Theo dõi nhiệt độ trung bình hằng tháng của Hà Nội trong năm 2023; b) Thể hiện cơ cấu (tỉ lệ phần trăm) các loại phương tiện học sinh dùng để đến trường; c) So sánh số học sinh nam và nữ ở các khối 6, 7, 8, 9.
=> a) <b>Biểu đồ đoạn thẳng</b> (vì biểu diễn sự thay đổi của nhiệt độ theo thời gian).
=> b) <b>Biểu đồ hình quạt tròn</b> (vì thể hiện tỉ lệ phần trăm của từng thành phần trong tổng thể).
=> c) <b>Biểu đồ cột kép</b> (vì so sánh hai nhóm nam và nữ trên cùng 4 khối lớp).
?? Một lớp 8A có $40$ học sinh, kết quả xếp loại học lực gồm: Tốt $10$ bạn, Khá $18$ bạn, Đạt $10$ bạn, Chưa đạt $2$ bạn. Tính tỉ lệ phần trăm và số đo góc ở tâm của mỗi hình quạt khi vẽ biểu đồ hình quạt tròn.
=> Tỉ lệ phần trăm và góc ở tâm của từng mức:
=> - Tốt: $\dfrac{10}{40} \cdot 100\% = 25\%$; góc ở tâm $= 25\% \cdot 360^\circ = 90^\circ$.
=> - Khá: $\dfrac{18}{40} \cdot 100\% = 45\%$; góc ở tâm $= 45\% \cdot 360^\circ = 162^\circ$.
=> - Đạt: $\dfrac{10}{40} \cdot 100\% = 25\%$; góc ở tâm $= 25\% \cdot 360^\circ = 90^\circ$.
=> - Chưa đạt: $\dfrac{2}{40} \cdot 100\% = 5\%$; góc ở tâm $= 5\% \cdot 360^\circ = 18^\circ$.
=> Kiểm tra lại: $25\% + 45\% + 25\% + 5\% = 100\%$ và $90^\circ + 162^\circ + 90^\circ + 18^\circ = 360^\circ$ (đúng).
?? Biểu đồ hình quạt tròn biểu diễn tỉ lệ các loại nước uống bán được trong ngày của một cửa hàng (tổng $200$ cốc): Trà sữa $40\%$, Nước cam $25\%$, Cà phê $20\%$, Nước suối $15\%$. Lập bảng thống kê số cốc bán được của từng loại.
=> Số cốc bán được của từng loại:
=> - Trà sữa: $200 \cdot 40\% = 80$ (cốc).
=> - Nước cam: $200 \cdot 25\% = 50$ (cốc).
=> - Cà phê: $200 \cdot 20\% = 40$ (cốc).
=> - Nước suối: $200 \cdot 15\% = 30$ (cốc).
=> Tổng: $80 + 50 + 40 + 30 = 200$ (cốc).
### 3. Lỗi hay gặp
x Dùng biểu đồ hình quạt tròn để biểu diễn sự thay đổi theo thời gian (sai mục đích; phải dùng biểu đồ đoạn thẳng hoặc cột).
x Quên ghi đơn vị, tên biểu đồ, chú giải (legend) khi vẽ biểu đồ cột kép hoặc biểu đồ hình quạt tròn.
x Tính nhầm góc ở tâm: lấy tỉ lệ phần trăm nhân $180^\circ$ thay vì $360^\circ$.
### 4. Mẹo nhớ
> <b>Cơ cấu / tỉ lệ % → Quạt tròn</b>; <b>Xu hướng theo thời gian → Đoạn thẳng</b>; <b>So sánh 1 nhóm → Cột</b>; <b>So sánh 2 nhóm → Cột kép</b>.
> Trong biểu đồ tròn: mỗi $1\%$ ứng với $3{,}6^\circ$; $25\%$ là góc vuông $90^\circ$; $50\%$ là nửa hình tròn $180^\circ$.

## Bài 20. Phân tích số liệu thống kê dựa vào biểu đồ
### 1. Lý thuyết trọng tâm
- <b>Phân tích số liệu từ biểu đồ</b> gồm các bước:
- 1) Đọc chính xác tên biểu đồ, đơn vị đo, chú giải và các giá trị tại từng điểm/cột/hình quạt.
- 2) Tìm các đặc trưng cơ bản: giá trị lớn nhất, giá trị nhỏ nhất, tổng, hiệu, tỉ số, mức tăng/giảm tuyệt đối và tỉ lệ phần trăm tăng/giảm.
- 3) Nhận xét xu hướng biến đổi (tăng đều, giảm dần, ổn định, biến động bất thường) và đưa ra kết luận hoặc dự đoán ngắn hạn.
! Công thức tính <b>tỉ lệ phần trăm tăng (hoặc giảm)</b> từ giá trị cũ $a$ sang giá trị mới $b$ ($a > 0$):
! $\text{Tỉ lệ tăng/giảm} = \dfrac{\lvert b - a \rvert}{a} \cdot 100\%$
- <b>Nhận biết biểu đồ gây hiểu nhầm (lưu ý quan trọng của SGK KNTT):</b>
- Trong biểu đồ cột hoặc đoạn thẳng, nếu <b>trục đứng không bắt đầu từ $0$</b> (cắt trục), sự chênh lệch giữa các cột/điểm sẽ bị phóng đại về mặt thị giác, dễ làm người đọc hiểu nhầm là tăng gấp nhiều lần.
- Nếu khoảng chia trên trục ngang (thời gian) không đều nhau, độ dốc của đoạn thẳng cũng gây sai lệch về tốc độ tăng/giảm.
- Nếu dùng biểu đồ tranh mà các biểu tượng phóng to cả chiều rộng lẫn chiều cao không đồng nhất, diện tích tăng nhanh hơn số liệu thực.
### 2. Ví dụ minh hoạ
?? Doanh thu của một cửa hàng sách trong 4 quý lần lượt là: Quý I: $120$ triệu đồng; Quý II: $150$ triệu đồng; Quý III: $135$ triệu đồng; Quý IV: $180$ triệu đồng. Tính tổng doanh thu cả năm và tỉ lệ phần trăm tăng doanh thu từ Quý I sang Quý II.
=> Tổng doanh thu cả năm: $120 + 150 + 135 + 180 = 585$ (triệu đồng).
=> Mức tăng từ Quý I sang Quý II: $150 - 120 = 30$ (triệu đồng).
=> Tỉ lệ phần trăm tăng từ Quý I sang Quý II: $\dfrac{30}{120} \cdot 100\% = 25\%$.
?? Trong biểu đồ cột biểu diễn số điểm 10 của hai lớp: lớp 8A có $22$ điểm 10, lớp 8B có $20$ điểm 10. Người vẽ chọn trục đứng bắt đầu từ $19$ (thay vì $0$) nên cột 8A cao gấp $3$ lần cột 8B. Một bạn nhìn vào biểu đồ nói: "Số điểm 10 của lớp 8A gấp 3 lần lớp 8B". Nhận xét đó đúng hay sai? Giải thích.
=> Nhận xét đó <b>sai</b>.
=> Tỉ số thực tế là $\dfrac{22}{20} = 1{,}1$ (lớp 8A chỉ nhiều hơn lớp 8B là $10\%$).
=> Sở dĩ cột 8A trông cao gấp $3$ lần cột 8B là vì trục đứng bắt đầu từ $19$ (chiều cao hiển thị chỉ thể hiện phần vượt trên $19$: $22 - 19 = 3$ và $20 - 19 = 1$).
?? Số lượng khách du lịch đến một địa phương qua các năm: năm 2020 là $1{,}2$ triệu lượt; năm 2021 là $1{,}5$ triệu lượt; năm 2022 là $1{,}8$ triệu lượt; năm 2023 là $2{,}1$ triệu lượt. Nhận xét xu hướng và dự đoán lượng khách năm 2024 nếu giữ nguyên tốc độ tăng.
=> Qua các năm 2020–2023, lượng khách du lịch tăng đều đặn: mỗi năm tăng thêm $0{,}3$ triệu lượt ($1{,}5 - 1{,}2 = 0{,}3$; $1{,}8 - 1{,}5 = 0{,}3$; $2{,}1 - 1{,}8 = 0{,}3$).
=> Nếu giữ nguyên tốc độ tăng này, dự đoán năm 2024 địa phương sẽ đón khoảng $2{,}1 + 0{,}3 = 2{,}4$ triệu lượt khách.
### 3. Lỗi hay gặp
x Nhầm mẫu số khi tính phần trăm tăng/giảm: lấy hiệu chia cho giá trị mới $b$ thay vì giá trị gốc (ban đầu) $a$.
x Nhầm "tăng thêm $5\%$ (điểm phần trăm)" với "tăng $5\%$ so với ban đầu". Ví dụ tỉ lệ tăng từ $20\%$ lên $25\%$ là tăng $5$ điểm phần trăm, nhưng tính theo tỉ lệ tăng tương đối là $\dfrac{25 - 20}{20} \cdot 100\% = 25\%$.
x Chỉ nhìn chiều cao cột bằng mắt thường mà không đọc số liệu trên trục đứng (dễ bị đánh lừa khi trục đứng không bắt đầu từ $0$).
### 4. Mẹo nhớ
> Tính % tăng/giảm: <b>"Lấy chênh lệch chia cho mốc ban đầu"</b> rồi nhân $100\%$.
> Đọc biểu đồ thông minh: luôn liếc nhanh <b>gốc trục đứng có phải số 0 không</b> trước khi nhận xét độ chênh lệch.

# Chương VI. Phân thức đại số
## Bài 21. Phân thức đại số
### 1. Lý thuyết trọng tâm
- <b>Định nghĩa phân thức đại số:</b> Một <b>phân thức đại số</b> (nói gọn là phân thức) là một biểu thức có dạng $\dfrac{A}{B}$, trong đó $A, B$ là những đa thức và $B$ khác đa thức $0$.
! $\dfrac{A}{B}$ ($A$: <b>tử thức</b> hay tử; $B$: <b>mẫu thức</b> hay mẫu; $B \ne 0$).
- <b>Chú ý:</b>
- Mỗi đa thức cũng được coi là một phân thức với mẫu thức bằng $1$ (ví dụ $2x + 3 = \dfrac{2x + 3}{1}$).
- Mọi số thực đều là phân thức đại số (ví dụ $0 = \dfrac{0}{1}$, $-5 = \dfrac{-5}{1}$).
- <b>Hai phân thức bằng nhau:</b>
! $\dfrac{A}{B} = \dfrac{C}{D} \iff A \cdot D = B \cdot C$ (với $B \ne 0,\ D \ne 0$).
- <b>Điều kiện xác định (ĐKXĐ) của phân thức:</b>
! Điều kiện xác định của phân thức $\dfrac{A}{B}$ là điều kiện của biến để giá trị của mẫu thức khác $0$: $B \ne 0$.
- <b>Giá trị của phân thức:</b> Khi thay các biến trong phân thức bằng các số thoả mãn <b>điều kiện xác định</b>, ta tính được giá trị của phân thức tại các giá trị đó của biến.
### 2. Ví dụ minh hoạ
?? Trong các biểu thức sau, biểu thức nào là phân thức đại số? Chỉ rõ tử thức và mẫu thức: a) $\dfrac{3x - 1}{x^2 + 2}$; b) $5x^2 - 7$; c) $\dfrac{\sqrt{x} + 1}{x - 2}$.
=> a) Là phân thức đại số, tử thức là $3x - 1$, mẫu thức là $x^2 + 2$.
=> b) Là phân thức đại số (đa thức), tử thức là $5x^2 - 7$, mẫu thức là $1$.
=> c) <b>Không</b> là phân thức đại số vì tử thức $\sqrt{x} + 1$ không phải là đa thức.
?? Dùng định nghĩa hai phân thức bằng nhau, chứng minh rằng: $\dfrac{x - 1}{x^2 - 1} = \dfrac{1}{x + 1}$ (với $x \ne \pm 1$).
=> Ta tính hai tích chéo:
=> $(x - 1) \cdot (x + 1) = x^2 - 1$.
=> $(x^2 - 1) \cdot 1 = x^2 - 1$.
=> Vì $(x - 1)(x + 1) = (x^2 - 1) \cdot 1$ nên $\dfrac{x - 1}{x^2 - 1} = \dfrac{1}{x + 1}$.
?? Tìm điều kiện xác định của mỗi phân thức sau: a) $P = \dfrac{2x + 5}{3x - 6}$; b) $Q = \dfrac{x + 1}{x^2 - 9}$.
=> a) $P$ xác định khi mẫu thức khác $0$: $3x - 6 \ne 0 \iff 3x \ne 6 \iff x \ne 2$.
=> b) $Q$ xác định khi $x^2 - 9 \ne 0 \iff (x - 3)(x + 3) \ne 0 \iff x \ne 3$ và $x \ne -3$ (viết gọn $x \ne \pm 3$).
?? Cho phân thức $A = \dfrac{x^2 - 4}{x - 2}$. Tìm điều kiện xác định và tính giá trị của $A$ tại $x = 5$ và $x = 2$.
=> Điều kiện xác định: $x - 2 \ne 0 \iff x \ne 2$.
=> Tại $x = 5$ (thoả mãn ĐKXĐ): $A = \dfrac{5^2 - 4}{5 - 2} = \dfrac{21}{3} = 7$.
=> Tại $x = 2$: không thoả mãn ĐKXĐ nên phân thức $A$ <b>không xác định</b> tại $x = 2$.
### 3. Lỗi hay gặp
x Cho rằng điều kiện xác định phải xét cả tử thức khác $0$. Đúng: ĐKXĐ chỉ yêu cầu <b>mẫu thức khác $0$</b> ($B \ne 0$); tử thức $A$ có thể bằng $0$.
x Giải sai $x^2 - 9 \ne 0$ thành $x \ne 3$ (bỏ sót nghiệm $x \ne -3$).
x Thay giá trị không thoả mãn ĐKXĐ vào phân thức sau khi rút gọn (VD: rút gọn $\dfrac{x^2 - 4}{x - 2} = x + 2$ rồi thay $x = 2$ được $4$ là sai, vì tại $x = 2$ phân thức ban đầu không xác định).
### 4. Mẹo nhớ
> Phân thức bằng nhau: <b>"Nhân chéo bằng nhau"</b> ($AD = BC$).
> Điều kiện xác định: luôn nhìn xuống <b>mẫu thức</b> và đặt <b>mẫu $\ne 0$</b>.

## Bài 22. Tính chất cơ bản của phân thức đại số
### 1. Lý thuyết trọng tâm
- <b>Tính chất cơ bản của phân thức:</b>
! Nếu nhân cả tử và mẫu của một phân thức với cùng một đa thức khác đa thức $0$ thì được một phân thức bằng phân thức đã cho: $\dfrac{A}{B} = \dfrac{A \cdot M}{B \cdot M}$ ($M$ là đa thức khác $0$).
! Nếu tử và mẫu của một phân thức có nhân tử chung thì khi chia cả tử và mẫu cho nhân tử chung đó ta được một phân thức bằng phân thức đã cho: $\dfrac{A}{B} = \dfrac{A : N}{B : N}$ ($N$ là một nhân tử chung).
- <b>Quy tắc đổi dấu:</b> Nếu đổi dấu cả tử và mẫu của một phân thức thì được một phân thức bằng phân thức đã cho:
! $\dfrac{A}{B} = \dfrac{-A}{-B}$ và $\dfrac{-A}{B} = \dfrac{A}{-B} = -\dfrac{A}{B}$
- <b>Rút gọn phân thức:</b> Để rút gọn một phân thức, ta thực hiện 2 bước:
- <b>Bước 1:</b> Phân tích tử và mẫu thành nhân tử (nếu cần) để tìm nhân tử chung.
- <b>Bước 2:</b> Chia cả tử và mẫu cho nhân tử chung đó.
- <b>Quy đồng mẫu thức nhiều phân thức:</b> Để quy đồng mẫu thức nhiều phân thức, ta thực hiện 3 bước:
- <b>Bước 1:</b> Phân tích các mẫu thức thành nhân tử rồi tìm <b>mẫu thức chung (MTC)</b> (gồm tích của BCNN các hệ số dương và các nhân tử chung – riêng, mỗi nhân tử lấy với <b>số mũ lớn nhất</b>).
- <b>Bước 2:</b> Tìm <b>nhân tử phụ</b> của mỗi mẫu thức (lấy MTC chia cho từng mẫu thức).
- <b>Bước 3:</b> Nhân cả tử và mẫu của mỗi phân thức với nhân tử phụ tương ứng.
### 2. Ví dụ minh hoạ
?? Rút gọn các phân thức sau: a) $\dfrac{12x^3y^2}{18xy^5}$; b) $\dfrac{x^2 - 4x + 4}{x^2 - 4}$.
=> a) Nhân tử chung của tử và mẫu là $6xy^2$.
=> $\dfrac{12x^3y^2}{18xy^5} = \dfrac{6xy^2 \cdot 2x^2}{6xy^2 \cdot 3y^3} = \dfrac{2x^2}{3y^3}$.
=> b) Phân tích tử và mẫu thành nhân tử: $x^2 - 4x + 4 = (x - 2)^2$ và $x^2 - 4 = (x - 2)(x + 2)$.
=> $\dfrac{x^2 - 4x + 4}{x^2 - 4} = \dfrac{(x - 2)^2}{(x - 2)(x + 2)} = \dfrac{x - 2}{x + 2}$.
?? Rút gọn phân thức $\dfrac{3x - 3y}{y^2 - x^2}$ (có áp dụng quy tắc đổi dấu).
=> Phân tích tử và mẫu: $3x - 3y = 3(x - y)$; $y^2 - x^2 = (y - x)(y + x) = -(x - y)(x + y)$.
=> $\dfrac{3x - 3y}{y^2 - x^2} = \dfrac{3(x - y)}{-(x - y)(x + y)} = \dfrac{-3}{x + y}$.
?? Quy đồng mẫu thức hai phân thức: $\dfrac{5}{2x^2 - 2x}$ và $\dfrac{3}{x^2 - 1}$.
=> Phân tích các mẫu thức thành nhân tử:
=> $2x^2 - 2x = 2x(x - 1)$; $\quad x^2 - 1 = (x - 1)(x + 1)$.
=> Mẫu thức chung: $\text{MTC} = 2x(x - 1)(x + 1)$.
=> Nhân tử phụ tương ứng: của mẫu thứ nhất là $(x + 1)$; của mẫu thứ hai là $2x$.
=> Quy đồng:
=> $\dfrac{5}{2x^2 - 2x} = \dfrac{5(x + 1)}{2x(x - 1)(x + 1)}$; $\quad \dfrac{3}{x^2 - 1} = \dfrac{3 \cdot 2x}{2x(x - 1)(x + 1)} = \dfrac{6x}{2x(x - 1)(x + 1)}$.
### 3. Lỗi hay gặp
x Rút gọn theo <b>số hạng</b> thay vì <b>nhân tử</b>! Ví dụ: rút gọn sai $\dfrac{x + 2}{x + 5} = \dfrac{2}{5}$ hoặc $\dfrac{x^2 + 3}{x} = x + 3$. Chỉ được rút gọn khi đã đưa về dạng <b>tích (nhân tử chung)</b>.
x Quên đổi dấu khi biến đổi $y - x = -(x - y)$: viết sai $\dfrac{x - y}{y - x} = 1$ (đúng phải là $-1$).
x Chọn thiếu nhân tử hoặc lấy số mũ nhỏ nhất khi tìm MTC (đúng phải lấy <b>số mũ lớn nhất</b>).
### 4. Mẹo nhớ
> Rút gọn phân thức: <b>"Tách thành tích rồi mới gạch"</b> — tuyệt đối không gạch số hạng trong tổng/hiệu.
> Đổi dấu $(b - a) = -(a - b)$ luôn giúp xuất hiện nhân tử chung nhanh chóng.

## Bài 23. Phép cộng và phép trừ phân thức đại số
### 1. Lý thuyết trọng tâm
- <b>Cộng hai phân thức cùng mẫu thức:</b> Cộng các tử thức với nhau và giữ nguyên mẫu thức:
! $\dfrac{A}{M} + \dfrac{B}{M} = \dfrac{A + B}{M}$
- <b>Cộng hai phân thức có mẫu thức khác nhau:</b> Quy đồng mẫu thức rồi cộng các phân thức có cùng mẫu thức vừa tìm được.
- <b>Tính chất của phép cộng phân thức:</b>
| Tính chất | Công thức |
| Giao hoán | $\dfrac{A}{B} + \dfrac{C}{D} = \dfrac{C}{D} + \dfrac{A}{B}$ |
| Kết hợp | $\left(\dfrac{A}{B} + \dfrac{C}{D}\right) + \dfrac{E}{F} = \dfrac{A}{B} + \left(\dfrac{C}{D} + \dfrac{E}{F}\right)$ |
| Cộng với $0$ | $\dfrac{A}{B} + 0 = \dfrac{A}{B}$ |
- <b>Phân thức đối:</b> Hai phân thức được gọi là đối nhau nếu tổng của chúng bằng $0$. Phân thức đối của $\dfrac{A}{B}$ kí hiệu là $-\dfrac{A}{B}$:
! $-\dfrac{A}{B} = \dfrac{-A}{B} = \dfrac{A}{-B}$
- <b>Trừ hai phân thức cùng mẫu thức:</b> Trừ tử thức của phân thức bị trừ cho tử thức của phân thức trừ và giữ nguyên mẫu thức:
! $\dfrac{A}{M} - \dfrac{B}{M} = \dfrac{A - B}{M}$
- <b>Trừ hai phân thức có mẫu thức khác nhau:</b> Quy đồng mẫu thức rồi trừ các phân thức có cùng mẫu thức vừa tìm được (hoặc cộng với phân thức đối: $\dfrac{A}{B} - \dfrac{C}{D} = \dfrac{A}{B} + \left(-\dfrac{C}{D}\right)$).
- <b>Chú ý:</b> Kết quả của phép cộng, trừ phân thức luôn nên được <b>rút gọn</b> tối giản. Khi gặp mẫu dạng $x - y$ và $y - x$, hãy dùng quy tắc đổi dấu để đưa về cùng mẫu trước khi quy đồng.
### 2. Ví dụ minh hoạ
?? Tính tổng: $\dfrac{2x + 1}{x - 3} + \dfrac{x - 10}{x - 3}$.
=> Hai phân thức có cùng mẫu thức là $x - 3$:
=> $\dfrac{2x + 1}{x - 3} + \dfrac{x - 10}{x - 3} = \dfrac{(2x + 1) + (x - 10)}{x - 3} = \dfrac{3x - 9}{x - 3} = \dfrac{3(x - 3)}{x - 3} = 3$.
?? Thực hiện phép tính: $\dfrac{3x + 2}{x - 1} - \dfrac{x - 4}{x - 1}$.
=> Trừ hai phân thức cùng mẫu (nhớ đặt ngoặc quanh tử thức thứ hai):
=> $\dfrac{3x + 2}{x - 1} - \dfrac{x - 4}{x - 1} = \dfrac{(3x + 2) - (x - 4)}{x - 1} = \dfrac{3x + 2 - x + 4}{x - 1} = \dfrac{2x + 6}{x - 1}$.
?? Tính: $\dfrac{x}{x - 2} + \dfrac{4}{2 - x}$.
=> Áp dụng quy tắc đổi dấu: $\dfrac{4}{2 - x} = \dfrac{-4}{x - 2}$.
=> Khi đó: $\dfrac{x}{x - 2} + \dfrac{4}{2 - x} = \dfrac{x}{x - 2} + \dfrac{-4}{x - 2} = \dfrac{x - 4}{x - 2}$.
?? Thực hiện phép tính: $\dfrac{1}{x - 1} - \dfrac{1}{x + 1} - \dfrac{2}{x^2 - 1}$.
=> Phân tích mẫu: $x^2 - 1 = (x - 1)(x + 1)$, nên $\text{MTC} = (x - 1)(x + 1)$.
=> Quy đồng mẫu thức:
=> $\dfrac{1}{x - 1} - \dfrac{1}{x + 1} - \dfrac{2}{x^2 - 1} = \dfrac{x + 1 - (x - 1) - 2}{(x - 1)(x + 1)} = \dfrac{x + 1 - x + 1 - 2}{(x - 1)(x + 1)} = \dfrac{0}{(x - 1)(x + 1)} = 0$.
### 3. Lỗi hay gặp
x Quên đổi dấu tất cả các hạng tử của tử thức thứ hai trong phép trừ: viết sai $\dfrac{3x + 2}{x - 1} - \dfrac{x - 4}{x - 1} = \dfrac{3x + 2 - x - 4}{x - 1}$ (phải là $+ 4$, không phải $- 4$).
x Cộng cả mẫu thức với mẫu thức: viết sai $\dfrac{1}{x} + \dfrac{1}{y} = \dfrac{2}{x + y}$. Đúng: $\dfrac{1}{x} + \dfrac{1}{y} = \dfrac{y + x}{xy}$.
x Quên rút gọn kết quả cuối cùng sau khi cộng/trừ xong.
### 4. Mẹo nhớ
> Trước dấu trừ phân thức, luôn <b>bọc ngoặc</b> tử thức thứ hai rồi mới bỏ ngoặc đổi dấu!
> Luôn kiểm tra xem có hai mẫu đối nhau như $(x - y)$ và $(y - x)$ không: <b>đổi dấu ngay</b> để khỏi quy đồng cồng kềnh.

## Bài 24. Phép nhân và phép chia phân thức đại số
### 1. Lý thuyết trọng tâm
- <b>Phép nhân hai phân thức:</b> Muốn nhân hai phân thức, ta nhân các tử thức với nhau, các mẫu thức với nhau:
! $\dfrac{A}{B} \cdot \dfrac{C}{D} = \dfrac{A \cdot C}{B \cdot D}$
- <b>Tính chất của phép nhân phân thức:</b>
| Tính chất | Công thức |
| Giao hoán | $\dfrac{A}{B} \cdot \dfrac{C}{D} = \dfrac{C}{D} \cdot \dfrac{A}{B}$ |
| Kết hợp | $\left(\dfrac{A}{B} \cdot \dfrac{C}{D}\right) \cdot \dfrac{E}{F} = \dfrac{A}{B} \cdot \left(\dfrac{C}{D} \cdot \dfrac{E}{F}\right)$ |
| Phân phối đối với phép cộng | $\dfrac{A}{B} \cdot \left(\dfrac{C}{D} + \dfrac{E}{F}\right) = \dfrac{A}{B} \cdot \dfrac{C}{D} + \dfrac{A}{B} \cdot \dfrac{E}{F}$ |
- <b>Phân thức nghịch đảo:</b> Hai phân thức gọi là nghịch đảo của nhau nếu tích của chúng bằng $1$. Với $\dfrac{A}{B} \ne 0$, phân thức nghịch đảo của $\dfrac{A}{B}$ là $\dfrac{B}{A}$.
- <b>Phép chia hai phân thức:</b> Muốn chia phân thức $\dfrac{A}{B}$ cho phân thức $\dfrac{C}{D}$ khác $0$, ta nhân $\dfrac{A}{B}$ với phân thức nghịch đảo của $\dfrac{C}{D}$:
! $\dfrac{A}{B} : \dfrac{C}{D} = \dfrac{A}{B} \cdot \dfrac{D}{C} \quad \left(\dfrac{C}{D} \ne 0\right)$
- <b>Thứ tự thực hiện phép tính trên phân thức:</b> Giống như với phân số: trong ngoặc trước → nhân, chia trước → cộng, trừ sau; nếu chỉ có nhân và chia thì thực hiện từ trái sang phải.
- <b>Mẹo kĩ thuật:</b> Trước khi nhân/chia, hãy <b>phân tích tử và mẫu thành nhân tử</b> rồi rút gọn chéo ngay để tránh nhân tung ra các đa thức bậc cao.
### 2. Ví dụ minh hoạ
?? Tính tích: $\dfrac{4x^2}{5y^3} \cdot \dfrac{15y^2}{8x^3}$.
=> Nhân tử với tử, mẫu với mẫu rồi rút gọn:
=> $\dfrac{4x^2 \cdot 15y^2}{5y^3 \cdot 8x^3} = \dfrac{60x^2y^2}{40x^3y^3} = \dfrac{3}{2xy}$.
?? Thực hiện phép nhân: $\dfrac{x^2 - 9}{2x + 4} \cdot \dfrac{x + 2}{x - 3}$.
=> Phân tích tử và mẫu thành nhân tử: $x^2 - 9 = (x - 3)(x + 3)$; $\ 2x + 4 = 2(x + 2)$.
=> $\dfrac{(x - 3)(x + 3)}{2(x + 2)} \cdot \dfrac{x + 2}{x - 3} = \dfrac{(x - 3)(x + 3)(x + 2)}{2(x + 2)(x - 3)} = \dfrac{x + 3}{2}$.
?? Thực hiện phép chia: $\dfrac{x^2 - 4}{x^2 + 4x + 4} : \dfrac{x - 2}{x + 2}$.
=> Đổi phép chia thành phép nhân với phân thức nghịch đảo:
=> $\dfrac{x^2 - 4}{x^2 + 4x + 4} \cdot \dfrac{x + 2}{x - 2} = \dfrac{(x - 2)(x + 2)}{(x + 2)^2} \cdot \dfrac{x + 2}{x - 2} = \dfrac{(x - 2)(x + 2)^2}{(x + 2)^2(x - 2)} = 1$.
?? Rút gọn biểu thức: $P = \left(\dfrac{1}{x - 1} + \dfrac{1}{x + 1}\right) : \dfrac{2x}{x^2 - 1}$ (với $x \ne 0,\ x \ne \pm 1$).
=> Bước 1 – Tính trong ngoặc trước:
=> $\dfrac{1}{x - 1} + \dfrac{1}{x + 1} = \dfrac{(x + 1) + (x - 1)}{(x - 1)(x + 1)} = \dfrac{2x}{x^2 - 1}$.
=> Bước 2 – Thực hiện phép chia:
=> $P = \dfrac{2x}{x^2 - 1} : \dfrac{2x}{x^2 - 1} = \dfrac{2x}{x^2 - 1} \cdot \dfrac{x^2 - 1}{2x} = 1$.
### 3. Lỗi hay gặp
x Đem đi quy đồng mẫu thức khi thực hiện phép nhân hoặc chia (không cần quy đồng; nhân là tử nhân tử, mẫu nhân mẫu).
x Lật ngược nhầm phân thức bị chia thay vì phân thức chia: viết sai $\dfrac{A}{B} : \dfrac{C}{D} = \dfrac{B}{A} \cdot \dfrac{C}{D}$.
x Thực hiện sai thứ tự phép chia liên tiếp: $\dfrac{A}{B} : \dfrac{C}{D} : \dfrac{E}{F}$ phải tính từ trái sang phải thành $\dfrac{A}{B} \cdot \dfrac{D}{C} \cdot \dfrac{F}{E}$ (không được nhóm hai phân thức sau rồi chia).
### 4. Mẹo nhớ
> <b>Nhân thẳng – Chia đảo ngược</b> (giữ nguyên phân thức đầu, lật ngược phân thức sau).
> Gặp phép nhân/chia đa thức: <b>"Phân tích nhân tử trước – rút gọn chéo ngay"</b>, đừng vội nhân phá ngoặc!
`});
