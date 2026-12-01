(window.DETAIL_SRC = window.DETAIL_SRC || []).push({
  key: '8|Toán',
  order: 3,
  text: String.raw`
# Chương VII. Phương trình bậc nhất và hàm số bậc nhất
## Bài 25. Phương trình bậc nhất một ẩn
### 1. Lý thuyết trọng tâm
- <b>Phương trình một ẩn</b> (ẩn $x$) là một hệ thức có dạng $A(x) = B(x)$, trong đó vế trái $A(x)$ và vế phải $B(x)$ là hai biểu thức của cùng một biến $x$.
- Số $x_0$ gọi là một <b>nghiệm</b> của phương trình $A(x) = B(x)$ nếu giá trị của $A(x)$ và $B(x)$ tại $x = x_0$ bằng nhau, tức là $A(x_0) = B(x_0)$.
- <b>Giải một phương trình</b> là tìm tất cả các nghiệm của nó.
! <b>Phương trình bậc nhất một ẩn</b> là phương trình có dạng $ax + b = 0$, với $a$, $b$ là hai số đã cho và $a \ne 0$.
- Hai quy tắc biến đổi để giải phương trình bậc nhất một ẩn:
- <b>Quy tắc chuyển vế:</b> Trong một phương trình, ta có thể chuyển một hạng tử từ vế này sang vế kia và <b>đổi dấu</b> hạng tử đó.
- <b>Quy tắc nhân (hoặc chia) với một số khác 0:</b> Trong một phương trình, ta có thể nhân (hoặc chia) cả hai vế với cùng một số khác 0.
! Cách giải phương trình bậc nhất $ax + b = 0\ (a \ne 0)$: $ax = -b \Leftrightarrow x = -\dfrac{b}{a}$. Phương trình bậc nhất một ẩn luôn có một nghiệm duy nhất $x = -\dfrac{b}{a}$.
- <b>Phương trình đưa được về dạng $ax + b = 0$:</b> Thực hiện quy đồng mẫu (nếu có mẫu số), bỏ dấu ngoặc, chuyển các hạng tử chứa ẩn sang một vế, các hằng số sang vế kia, rồi thu gọn về dạng $ax = c$.
| Dạng sau khi thu gọn | Kết luận về nghiệm |
| $ax = c$ với $a \ne 0$ | Có nghiệm duy nhất $x = \dfrac{c}{a}$ |
| $0x = c$ với $c \ne 0$ | Phương trình <b>vô nghiệm</b> |
| $0x = 0$ | Phương trình có <b>vô số nghiệm</b> (nghiệm đúng với mọi $x$) |
### 2. Ví dụ minh hoạ
?? Giải phương trình: $3x - 15 = 0$.
=> Chuyển $-15$ sang vế phải và đổi dấu: $3x = 15$.
=> Chia cả hai vế cho $3$: $x = \dfrac{15}{3} = 5$.
=> Vậy phương trình có nghiệm duy nhất là $x = 5$.
?? Giải phương trình: $5x - 3(2x - 1) = 4 - (x + 2)$.
=> Bỏ dấu ngoặc ở hai vế: $5x - 6x + 3 = 4 - x - 2$.
=> Thu gọn từng vế: $-x + 3 = 2 - x$.
=> Chuyển ẩn sang vế trái, hằng số sang vế phải: $-x + x = 2 - 3$.
=> Thu gọn: $0x = -1$ (vô lí).
=> Vậy phương trình đã cho vô nghiệm.
?? Giải phương trình: $\dfrac{2x - 1}{3} - \dfrac{x + 2}{2} = \dfrac{5 - x}{6}$.
=> Quy đồng mẫu hai vế với mẫu chung là $6$:
=> $\dfrac{2(2x - 1)}{6} - \dfrac{3(x + 2)}{6} = \dfrac{5 - x}{6}$.
=> Nhân cả hai vế với $6$ để khử mẫu: $2(2x - 1) - 3(x + 2) = 5 - x$.
=> Bỏ dấu ngoặc: $4x - 2 - 3x - 6 = 5 - x$.
=> Thu gọn vế trái: $x - 8 = 5 - x$.
=> Chuyển vế: $x + x = 5 + 8 \Rightarrow 2x = 13 \Rightarrow x = \dfrac{13}{2}$.
=> Vậy nghiệm của phương trình là $x = \dfrac{13}{2}$.
?? Tìm giá trị của $m$ để phương trình $(m - 2)x + 3 = 0$ nhận $x = -1$ là nghiệm.
=> Thay $x = -1$ vào phương trình ta được: $(m - 2)(-1) + 3 = 0$.
=> $-m + 2 + 3 = 0 \Rightarrow -m + 5 = 0 \Rightarrow m = 5$.
=> Kiểm tra: với $m = 5$, hệ số $a = m - 2 = 3 \ne 0$, thoả mãn. Vậy $m = 5$.
### 3. Lỗi hay gặp
x Chuyển vế một hạng tử nhưng quên đổi dấu, ví dụ $2x - 5 = 3 \Rightarrow 2x = 3 - 5$. Đúng: $2x = 3 + 5 = 8$.
x Khi khử mẫu có dấu trừ trước phân thức, quên đổi dấu các hạng tử trên tử: $-\dfrac{x + 2}{2}$ quy đồng thành $-\dfrac{3x + 6}{6}$ rồi viết thành $-3x + 6$. Đúng phải là $-3(x + 2) = -3x - 6$.
x Nhầm $0x = 0$ là vô nghiệm hoặc $0x = 5$ có nghiệm $x = 0$. Đúng: $0x = 0$ vô số nghiệm, $0x = 5$ vô nghiệm.
### 4. Mẹo nhớ
> Giải phương trình đưa về $ax + b = 0$: "Quy đồng khử mẫu → Bỏ ngoặc → Chuyển ẩn một bên, số một bên → Thu gọn → Chia hệ số của $x$".
> Sau khi tìm được $x$, nhẩm thay ngược lại vào phương trình ban đầu để kiểm tra hai vế có bằng nhau không.

## Bài 26. Giải bài toán bằng cách lập phương trình
### 1. Lý thuyết trọng tâm
- Giải bài toán bằng cách lập phương trình là chuyển các mối quan hệ trong đề bài thực tế thành một phương trình đại số để tìm đại lượng chưa biết.
! <b>Các bước giải bài toán bằng cách lập phương trình:</b>
- <b>Bước 1 (Lập phương trình):</b>
- Chọn ẩn số và đặt <b>điều kiện thích hợp</b> cho ẩn số (kèm đơn vị).
- Biểu diễn các đại lượng chưa biết theo ẩn và các đại lượng đã biết.
- Lập phương trình biểu thị mối quan hệ giữa các đại lượng.
- <b>Bước 2 (Giải phương trình):</b> Giải phương trình vừa lập được.
- <b>Bước 3 (Trả lời):</b> Kiểm tra xem nghiệm tìm được có thoả mãn điều kiện của ẩn hay không, rồi kết luận rõ ràng theo câu hỏi của đề bài (kèm đơn vị).
- Một số công thức liên hệ thường gặp:
| Dạng toán | Công thức cốt lõi | Lưu ý điều kiện |
| Chuyển động | $s = v \cdot t;\quad v = \dfrac{s}{t};\quad t = \dfrac{s}{v}$ | Đổi thống nhất đơn vị (km, giờ, km/h); $v > 0,\ t > 0$ |
| Chuyển động trên sông | $v_{\text{xuôi}} = v_{\text{thực}} + v_{\text{nước}};\quad v_{\text{ngược}} = v_{\text{thực}} - v_{\text{nước}}$ | $v_{\text{thực}} > v_{\text{nước}} > 0$ |
| Năng suất – Công việc | Khối lượng công việc $=$ Năng suất $\times$ Thời gian | Số sản phẩm, số người thường là số nguyên dương |
| Phần trăm – Mua bán | Tăng $p\%$: nhân $(1 + \dfrac{p}{100})$; Giảm $p\%$: nhân $(1 - \dfrac{p}{100})$ | Giá tiền, số lượng $> 0$ |
| Số học (số có 2 chữ số) | $\overline{ab} = 10a + b$ | $a \in \{1; \ldots; 9\},\ b \in \{0; \ldots; 9\}$ |
### 2. Ví dụ minh hoạ
?? Một ô tô đi từ A đến B với vận tốc $50\ \text{km/h}$, lúc về từ B về A đi với vận tốc $40\ \text{km/h}$. Biết thời gian về nhiều hơn thời gian đi là $30$ phút. Tính độ dài quãng đường AB.
=> Đổi $30\ \text{phút} = \dfrac{1}{2}\ \text{giờ}$.
=> Gọi độ dài quãng đường AB là $x\ (\text{km})$, điều kiện $x > 0$.
=> Thời gian đi từ A đến B là $\dfrac{x}{50}$ (giờ); thời gian về từ B về A là $\dfrac{x}{40}$ (giờ).
=> Vì thời gian về nhiều hơn thời gian đi $\dfrac{1}{2}$ giờ nên ta có phương trình: $\dfrac{x}{40} - \dfrac{x}{50} = \dfrac{1}{2}$.
=> Quy đồng mẫu chung là $200$: $\dfrac{5x}{200} - \dfrac{4x}{200} = \dfrac{100}{200} \Rightarrow 5x - 4x = 100 \Rightarrow x = 100$.
=> Giá trị $x = 100$ thoả mãn điều kiện $x > 0$.
=> Vậy độ dài quãng đường AB là $100\ \text{km}$.
?? Một phân xưởng theo kế hoạch mỗi ngày phải may $40$ chiếc áo. Khi thực hiện, nhờ cải tiến kĩ thuật nên mỗi ngày phân xưởng may được $50$ chiếc áo. Vì vậy phân xưởng đã hoàn thành trước kế hoạch $2$ ngày và còn may thêm được $20$ chiếc áo. Tính số áo phân xưởng phải may theo kế hoạch.
=> Gọi số áo phân xưởng phải may theo kế hoạch là $x$ (chiếc), điều kiện $x \in \mathbb{N}^*$.
=> Thời gian dự định theo kế hoạch là $\dfrac{x}{40}$ (ngày).
=> Thực tế số áo may được là $x + 20$ (chiếc), thời gian thực hiện là $\dfrac{x + 20}{50}$ (ngày).
=> Vì hoàn thành trước kế hoạch $2$ ngày nên: $\dfrac{x}{40} - \dfrac{x + 20}{50} = 2$.
=> Nhân hai vế với $200$: $5x - 4(x + 20) = 400 \Rightarrow 5x - 4x - 80 = 400 \Rightarrow x = 480$.
=> Giá trị $x = 480$ thoả mãn điều kiện $x \in \mathbb{N}^*$.
=> Vậy theo kế hoạch phân xưởng phải may $480$ chiếc áo.
?? Nhân dịp khai giảng, một cửa hàng giảm giá $15\%$ cho một chiếc cặp sách. Bạn Nam mua chiếc cặp đó và phải trả $255\,000$ đồng. Hỏi giá niêm yết ban đầu của chiếc cặp sách là bao nhiêu?
=> Gọi giá niêm yết ban đầu của chiếc cặp là $x$ (đồng), điều kiện $x > 0$.
=> Sau khi giảm $15\%$, giá bán của chiếc cặp là $(1 - 0,15)x = 0,85x$ (đồng).
=> Theo đề bài ta có phương trình: $0,85x = 255\,000$.
=> Giải ra: $x = \dfrac{255\,000}{0,85} = 300\,000$ (thoả mãn $x > 0$).
=> Vậy giá niêm yết ban đầu của chiếc cặp sách là $300\,000$ đồng.
?? Hai lớp 8A và 8B có tổng cộng $84$ học sinh. Nếu chuyển $2$ học sinh từ lớp 8A sang lớp 8B thì số học sinh hai lớp bằng nhau. Tính số học sinh ban đầu của mỗi lớp.
=> Gọi số học sinh ban đầu của lớp 8A là $x$ (học sinh), điều kiện $x \in \mathbb{N}^*,\ 2 < x < 84$.
=> Số học sinh ban đầu của lớp 8B là $84 - x$ (học sinh).
=> Sau khi chuyển $2$ học sinh từ 8A sang 8B: lớp 8A còn $x - 2$, lớp 8B có $(84 - x) + 2 = 86 - x$.
=> Ta có phương trình: $x - 2 = 86 - x \Rightarrow 2x = 88 \Rightarrow x = 44$ (thoả mãn điều kiện).
=> Số học sinh lớp 8B là $84 - 44 = 40$ (học sinh).
=> Vậy ban đầu lớp 8A có $44$ học sinh, lớp 8B có $40$ học sinh.
### 3. Lỗi hay gặp
x Quên đổi đơn vị thời gian (để nguyên $30$ phút thay vì $\dfrac{1}{2}$ giờ khi vận tốc tính bằng km/h).
x Quên đặt điều kiện cho ẩn và quên đối chiếu nghiệm với điều kiện trước khi kết luận.
x Lập ngược dấu hiệu hai đại lượng: "thời gian về nhiều hơn thời gian đi $0,5$ giờ" lại viết $t_{\text{đi}} - t_{\text{về}} = 0,5$. Đúng: $t_{\text{về}} - t_{\text{đi}} = 0,5$.
### 4. Mẹo nhớ
> Kẻ bảng 3 cột (ví dụ: $s$, $v$, $t$ hoặc Năng suất, Thời gian, Tổng sản phẩm) và 2 dòng (Dự định / Thực tế hoặc Lúc đi / Lúc về) giúp lập phương trình nhanh và không nhầm.
> Luôn tự hỏi: "Đại lượng nào lớn hơn?" rồi lấy <b>lớn trừ nhỏ = phần hơn kém</b>.

## Bài 27. Khái niệm hàm số và đồ thị của hàm số
### 1. Lý thuyết trọng tâm
! <b>Khái niệm hàm số:</b> Nếu đại lượng $y$ phụ thuộc vào đại lượng thay đổi $x$ sao cho với mỗi giá trị của $x$ ta luôn xác định được <b>chỉ một</b> giá trị tương ứng của $y$ thì $y$ được gọi là <b>hàm số</b> của $x$ và $x$ gọi là <b>biến số</b>.
- Khi $y$ là hàm số của $x$, ta thường viết $y = f(x)$, $y = g(x)$, …
- Giá trị của hàm số $y = f(x)$ tại $x = a$ được kí hiệu là $f(a)$.
- <b>Mặt phẳng toạ độ $Oxy$:</b> Gồm hai trục số vuông góc với nhau tại gốc toạ độ $O(0; 0)$:
- Trục nằm ngang $Ox$ là <b>trục hoành</b>; trục thẳng đứng $Oy$ là <b>trục tung</b>.
- Hai trục chia mặt phẳng thành $4$ góc phần tư: góc phần tư thứ I ($x > 0,\ y > 0$), thứ II ($x < 0,\ y > 0$), thứ III ($x < 0,\ y < 0$), thứ IV ($x > 0,\ y < 0$).
! <b>Toạ độ của một điểm $M$:</b> Mỗi điểm $M$ trên mặt phẳng toạ độ xác định duy nhất một cặp số $(x_0; y_0)$, kí hiệu $M(x_0; y_0)$, trong đó $x_0$ là <b>hoành độ</b> (viết trước), $y_0$ là <b>tung độ</b> (viết sau).
- Điểm nằm trên trục hoành $Ox$ có tung độ bằng $0$: $(x_0; 0)$. Điểm nằm trên trục tung $Oy$ có hoành độ bằng $0$: $(0; y_0)$.
! <b>Đồ thị của hàm số $y = f(x)$</b> là tập hợp tất cả các điểm biểu diễn các cặp giá trị tương ứng $(x; f(x))$ trên mặt phẳng toạ độ $Oxy$.
- Điểm $M(x_0; y_0)$ thuộc đồ thị hàm số $y = f(x)$ khi và chỉ khi $y_0 = f(x_0)$.
| Vị trí điểm $M(x; y)$ | Dấu của $x$ | Dấu của $y$ |
| Góc phần tư thứ I | $x > 0$ | $y > 0$ |
| Góc phần tư thứ II | $x < 0$ | $y > 0$ |
| Góc phần tư thứ III | $x < 0$ | $y < 0$ |
| Góc phần tư thứ IV | $x > 0$ | $y < 0$ |
### 2. Ví dụ minh hoạ
?? Cho hàm số $y = f(x) = 2x^2 - 3x + 1$. Tính $f(0)$, $f(2)$ và $f(-1)$.
=> $f(0) = 2 \cdot 0^2 - 3 \cdot 0 + 1 = 1$.
=> $f(2) = 2 \cdot 2^2 - 3 \cdot 2 + 1 = 8 - 6 + 1 = 3$.
=> $f(-1) = 2 \cdot (-1)^2 - 3 \cdot (-1) + 1 = 2 + 3 + 1 = 6$.
?? Trong các bảng giá trị sau, bảng nào xác định $y$ là một hàm số của $x$?
Bảng A: $x = 1 \to y = 2$; $x = 2 \to y = 4$; $x = 3 \to y = 4$.
Bảng B: $x = 1 \to y = 2$; $x = 1 \to y = 5$; $x = 3 \to y = 6$.
=> Ở Bảng A, mỗi giá trị của $x$ cho duy nhất một giá trị của $y$ (việc hai $x$ khác nhau cùng cho $y = 4$ vẫn hợp lệ) nên Bảng A xác định $y$ là hàm số của $x$.
=> Ở Bảng B, tại $x = 1$ có tới hai giá trị $y = 2$ và $y = 5$, vi phạm điều kiện "chỉ một giá trị tương ứng của $y$". Vậy Bảng B không xác định $y$ là hàm số của $x$.
?? Xét các điểm $A(2; -3)$, $B(-4; 0)$, $C(0; 5)$, $D(-1; -2)$. Nêu vị trí của mỗi điểm trên mặt phẳng toạ độ $Oxy$.
=> $A(2; -3)$ có $x > 0,\ y < 0$ nên thuộc góc phần tư thứ IV.
=> $B(-4; 0)$ có tung độ bằng $0$ nên nằm trên trục hoành $Ox$.
=> $C(0; 5)$ có hoành độ bằng $0$ nên nằm trên trục tung $Oy$.
=> $D(-1; -2)$ có $x < 0,\ y < 0$ nên thuộc góc phần tư thứ III.
?? Điểm nào trong hai điểm $M(2; 5)$ và $N(-1; 0)$ thuộc đồ thị hàm số $y = 3x - 1$?
=> Với $M(2; 5)$: thay $x = 2$ vào hàm số được $y = 3 \cdot 2 - 1 = 5$, đúng bằng tung độ của $M$. Vậy $M(2; 5)$ thuộc đồ thị hàm số.
=> Với $N(-1; 0)$: thay $x = -1$ vào hàm số được $y = 3 \cdot (-1) - 1 = -4 \ne 0$. Vậy $N(-1; 0)$ không thuộc đồ thị hàm số.
### 3. Lỗi hay gặp
x Viết ngược thứ tự toạ độ thành $(y; x)$ thay vì $(x; y)$. Ví dụ điểm trên trục tung cách gốc $O$ một đoạn $3$ đơn vị lên trên lại ghi $(3; 0)$, đúng phải là $(0; 3)$.
x Nhầm lẫn: thấy hai giá trị $x$ khác nhau cho cùng một giá trị $y$ rồi kết luận không phải hàm số. Điều cấm chỉ là <b>một $x$ cho nhiều $y$</b>.
x Khi tính $f(-1)$ với $x^2$, viết $-1^2 = -1$ thay vì $(-1)^2 = 1$.
### 4. Mẹo nhớ
> Toạ độ $(x; y)$: "Hoành trước – Tung sau", giống thứ tự bảng chữ cái $x$ đứng trước $y$.
> Nằm trên trục nào thì toạ độ kia bằng $0$: trên $Ox \Rightarrow y = 0$; trên $Oy \Rightarrow x = 0$.

## Bài 28. Hàm số bậc nhất và đồ thị của hàm số bậc nhất
### 1. Lý thuyết trọng tâm
! <b>Hàm số bậc nhất</b> là hàm số cho bởi công thức $y = ax + b$, trong đó $a$, $b$ là các số cho trước và $a \ne 0$.
- Khi $b = 0$, hàm số có dạng $y = ax\ (a \ne 0)$ (trường hợp riêng là hàm số tỉ lệ thuận).
! <b>Đồ thị của hàm số bậc nhất $y = ax + b\ (a \ne 0)$</b> là một <b>đường thẳng</b> cắt trục tung tại điểm có tung độ bằng $b$, tức là đi qua điểm $(0; b)$.
- <b>Cách vẽ đồ thị hàm số $y = ax + b\ (a \ne 0)$:</b>
- <b>Trường hợp 1 ($b = 0$, tức $y = ax$):</b> Đồ thị đi qua gốc toạ độ $O(0; 0)$ và điểm $A(1; a)$. Kẻ đường thẳng qua $O$ và $A$.
- <b>Trường hợp 2 ($b \ne 0$):</b>
- Cho $x = 0 \Rightarrow y = b$, ta được giao điểm với trục tung $P(0; b)$.
- Cho $y = 0 \Rightarrow x = -\dfrac{b}{a}$, ta được giao điểm với trục hoành $Q\left(-\dfrac{b}{a}; 0\right)$ (hoặc chọn một giá trị $x$ nguyên thích hợp sao cho $y$ nguyên để dễ vẽ chính xác).
- Kẻ đường thẳng đi qua hai điểm $P$ và $Q$, ta được đồ thị của hàm số $y = ax + b$.
- Đồ thị hàm số $y = ax + b\ (a \ne 0)$ cũng được gọi là <b>đường thẳng $y = ax + b$</b>; số $b$ gọi là <b>tung độ gốc</b> của đường thẳng.
### 2. Ví dụ minh hoạ
?? Trong các hàm số sau, hàm số nào là hàm số bậc nhất? Hãy xác định hệ số $a$, $b$ của chúng: a) $y = 5 - 2x$; b) $y = 3x^2 + 1$; c) $y = \dfrac{x}{4}$; d) $y = 0 \cdot x + 7$.
=> a) $y = -2x + 5$ là hàm số bậc nhất với $a = -2,\ b = 5$.
=> b) $y = 3x^2 + 1$ có $x^2$ nên không phải hàm số bậc nhất.
=> c) $y = \dfrac{1}{4}x + 0$ là hàm số bậc nhất với $a = \dfrac{1}{4},\ b = 0$.
=> d) $y = 7$ có $a = 0$ nên không phải hàm số bậc nhất (đây là hàm hằng).
?? Tìm toạ độ giao điểm của đường thẳng $y = 2x - 4$ với hai trục toạ độ $Ox$, $Oy$ và nêu cách vẽ đồ thị của hàm số này.
=> Giao điểm với trục tung $Oy$: cho $x = 0 \Rightarrow y = -4$, được điểm $A(0; -4)$.
=> Giao điểm với trục hoành $Ox$: cho $y = 0 \Rightarrow 2x - 4 = 0 \Rightarrow x = 2$, được điểm $B(2; 0)$.
=> Vẽ hệ trục toạ độ $Oxy$, xác định hai điểm $A(0; -4)$ và $B(2; 0)$, kẻ đường thẳng đi qua $A$ và $B$ ta được đồ thị hàm số $y = 2x - 4$.
?? Tìm $m$ để đồ thị hàm số $y = (m + 1)x - 3$ là một hàm số bậc nhất và đi qua điểm $M(2; 5)$.
=> Điều kiện để hàm số là hàm số bậc nhất: $m + 1 \ne 0 \Rightarrow m \ne -1$.
=> Đồ thị đi qua $M(2; 5)$ nên thay $x = 2,\ y = 5$ vào công thức hàm số: $5 = (m + 1) \cdot 2 - 3$.
=> $2m + 2 - 3 = 5 \Rightarrow 2m - 1 = 5 \Rightarrow 2m = 6 \Rightarrow m = 3$ (thoả mãn $m \ne -1$).
=> Vậy $m = 3$.
?? Một hãng taxi quy định giá mở cửa là $12\,000$ đồng và mỗi ki-lô-mét tiếp theo tính $15\,000$ đồng. Viết công thức tính số tiền $y$ (nghìn đồng) theo quãng đường đi được $x$ (km). Nếu đi $8\ \text{km}$ thì phải trả bao nhiêu tiền?
=> Công thức hàm số bậc nhất biểu thị số tiền (tính theo nghìn đồng): $y = 15x + 12$ (với $x \ge 0$).
=> Khi $x = 8$: $y = 15 \cdot 8 + 12 = 120 + 12 = 132$ (nghìn đồng).
=> Vậy đi $8\ \text{km}$ phải trả $132\,000$ đồng.
### 3. Lỗi hay gặp
x Xác định sai hệ số $a$, $b$ khi thứ tự bị đảo: với $y = 5 - 2x$, viết nhầm $a = 5,\ b = -2$. Đúng: $a$ luôn là hệ số đi với $x$, nên $a = -2,\ b = 5$.
x Quên điều kiện $a \ne 0$ khi tìm tham số $m$ để hàm số $y = (m - 1)x + 2$ là hàm số bậc nhất.
x Vẽ đồ thị $y = ax + b$ chỉ dừng lại ở đoạn thẳng nối hai điểm $P$ và $Q$. Đồ thị là <b>đường thẳng</b> nên phải kéo dài về hai phía.
### 4. Mẹo nhớ
> Muốn vẽ đường thẳng chỉ cần <b>2 điểm</b>; ưu tiên lấy $x = 0$ để được ngay $(0; b)$, rồi lấy $y = 0$ hoặc một số $x$ nguyên cho ra $y$ nguyên gọn đẹp.
> Công thức $y = ax + b$: $a$ gắn với $x$, $b$ đứng một mình (tung độ gốc).

## Bài 29. Hệ số góc của đường thẳng
### 1. Lý thuyết trọng tâm
- Trên mặt phẳng toạ độ $Oxy$, cho đường thẳng $y = ax + b\ (a \ne 0)$ cắt trục $Ox$ tại điểm $A$. Góc $\alpha$ tạo bởi tia $Ax$ (chiều dương của trục $Ox$) và tia $AT$ (phần đường thẳng nằm phía trên trục $Ox$) gọi là <b>góc tạo bởi đường thẳng $y = ax + b$ và trục $Ox$</b>.
! Trong phương trình đường thẳng $y = ax + b\ (a \ne 0)$, hệ số $a$ được gọi là <b>hệ số góc</b> của đường thẳng đó.
- <b>Ý nghĩa của hệ số góc $a$:</b>
- Khi $a > 0$: góc $\alpha$ là <b>góc nhọn</b> ($\alpha < 90^\circ$); đường thẳng đi lên từ trái sang phải; $a$ càng lớn thì góc $\alpha$ càng lớn (đường thẳng càng dốc lên).
- Khi $a < 0$: góc $\alpha$ là <b>góc tù</b> ($\alpha > 90^\circ$); đường thẳng đi xuống từ trái sang phải; $a$ càng lớn (càng gần $0$) thì góc $\alpha$ càng lớn.
! <b>Vị trí tương đối của hai đường thẳng</b> $d: y = ax + b\ (a \ne 0)$ và $d': y = a'x + b'\ (a' \ne 0)$:
| Vị trí tương đối của $d$ và $d'$ | Điều kiện về hệ số |
| Song song ($d \parallel d'$) | $a = a'$ và $b \ne b'$ |
| Trùng nhau ($d \equiv d'$) | $a = a'$ và $b = b'$ |
| Cắt nhau ($d$ cắt $d'$) | $a \ne a'$ |
- <b>Trường hợp đặc biệt:</b> Hai đường thẳng $d$ và $d'$ cắt nhau tại một điểm trên trục tung $Oy$ khi và chỉ khi $a \ne a'$ và $b = b'$.
### 2. Ví dụ minh hoạ
?? Tìm hệ số góc của các đường thẳng sau và cho biết góc tạo bởi mỗi đường thẳng với trục $Ox$ là góc nhọn hay góc tù: a) $y = 3x - 5$; b) $y = -\dfrac{1}{2}x + 4$; c) $y = 2 - x$.
=> a) Hệ số góc $a = 3 > 0 \Rightarrow$ góc tạo bởi đường thẳng với trục $Ox$ là góc nhọn.
=> b) Hệ số góc $a = -\dfrac{1}{2} < 0 \Rightarrow$ góc tạo bởi đường thẳng với trục $Ox$ là góc tù.
=> c) Viết lại $y = -x + 2$, hệ số góc $a = -1 < 0 \Rightarrow$ góc tạo bởi đường thẳng với trục $Ox$ là góc tù.
?? Cho ba đường thẳng $d_1: y = 2x - 1$, $d_2: y = 2x + 3$, $d_3: y = -x + 3$. Hãy chỉ ra các cặp đường thẳng song song và các cặp đường thẳng cắt nhau.
=> Xét $d_1$ và $d_2$: có $a_1 = a_2 = 2$ và $b_1 = -1 \ne b_2 = 3 \Rightarrow d_1 \parallel d_2$.
=> Xét $d_1$ và $d_3$: có $a_1 = 2 \ne a_3 = -1 \Rightarrow d_1$ cắt $d_3$.
=> Xét $d_2$ và $d_3$: có $a_2 = 2 \ne a_3 = -1 \Rightarrow d_2$ cắt $d_3$ (hơn nữa vì $b_2 = b_3 = 3$ nên chúng cắt nhau tại điểm $(0; 3)$ trên trục tung).
?? Tìm hàm số bậc nhất có đồ thị là đường thẳng song song với đường thẳng $y = -3x + 2$ và đi qua điểm $A(1; 4)$.
=> Gọi phương trình đường thẳng cần tìm là $y = ax + b\ (a \ne 0)$.
=> Vì đường thẳng song song với $y = -3x + 2$ nên $a = -3$ và $b \ne 2$. Khi đó đường thẳng có dạng $y = -3x + b$.
=> Vì đường thẳng đi qua $A(1; 4)$ nên thay $x = 1,\ y = 4$: $4 = -3 \cdot 1 + b \Rightarrow b = 7$ (thoả mãn $b \ne 2$).
=> Vậy hàm số bậc nhất cần tìm là $y = -3x + 7$.
?? Tìm giá trị của $m$ để hai đường thẳng $y = (m - 1)x + 3$ và $y = 2x + m$ song song với nhau.
=> Điều kiện để hai đường thẳng là đồ thị hàm số bậc nhất: $m - 1 \ne 0 \Rightarrow m \ne 1$.
=> Hai đường thẳng song song khi và chỉ khi: $m - 1 = 2$ và $3 \ne m$.
=> Từ $m - 1 = 2 \Rightarrow m = 3$. Kiểm tra điều kiện: $m = 3 \ne 1$ và $3 \ne 3$ là <b>sai</b>!
=> Với $m = 3$, hai đường thẳng có cùng $a = 2$ và cùng $b = 3$ nên chúng <b>trùng nhau</b>, không song song.
=> Vậy không có giá trị nào của $m$ để hai đường thẳng song song với nhau.
### 3. Lỗi hay gặp
x Kết luận hai đường thẳng song song chỉ dựa vào $a = a'$ mà quên kiểm tra điều kiện $b \ne b'$ (như ví dụ 4 ở trên dễ dẫn đến nhầm trùng nhau thành song song).
x Quên điều kiện hàm số bậc nhất ($a \ne 0,\ a' \ne 0$) khi tìm $m$ để hai đường thẳng cắt nhau.
### 4. Mẹo nhớ
> Hệ số góc $a$: "Dương đi lên (góc nhọn) – Âm đi xuống (góc tù)".
> Hai đường thẳng: cùng $a$ khác $b$ → song song; cùng $a$ cùng $b$ → trùng nhau; khác $a$ → cắt nhau.

# Chương VIII. Mở đầu về tính xác suất của biến cố
## Bài 30. Kết quả có thể và kết quả thuận lợi
### 1. Lý thuyết trọng tâm
- Trong thực tế, ta thường gặp các hành động, thực nghiệm mà trước khi thực hiện không thể biết trước kết quả nhưng biết được tất cả các kết quả có thể xảy ra (gọi là <b>phép thử</b> hay hành động/thực nghiệm ngẫu nhiên).
! <b>Kết quả có thể</b> của một hành động, thực nghiệm là tất cả các kết quả có thể xảy ra khi thực hiện hành động, thực nghiệm đó.
! <b>Kết quả thuận lợi cho một biến cố $E$</b> là một kết quả có thể của hành động, thực nghiệm làm cho biến cố $E$ <b>xảy ra</b>.
- Khi liệt kê các kết quả có thể, cần đảm bảo: <b>đầy đủ</b> (không bỏ sót) và <b>không trùng lặp</b>.
- Một số ví dụ quen thuộc về tập các kết quả có thể:
| Hành động / Thực nghiệm | Các kết quả có thể | Số kết quả có thể |
| Tung một đồng xu cân đối | Sấp (S), Ngửa (N) | $2$ |
| Gieo một con xúc xắc 6 mặt | Mặt $1, 2, 3, 4, 5, 6$ chấm | $6$ |
| Rút ngẫu nhiên 1 thẻ từ hộp ghi số $1$ đến $10$ | Số $1; 2; 3; 4; 5; 6; 7; 8; 9; 10$ | $10$ |
| Chọn ngẫu nhiên 1 ngày trong tuần | Thứ Hai, Thứ Ba, …, Chủ Nhật | $7$ |
- <b>Biến cố chắc chắn</b> nhận mọi kết quả có thể làm kết quả thuận lợi; <b>biến cố không thể</b> không có kết quả thuận lợi nào ($0$ kết quả thuận lợi).
### 2. Ví dụ minh hoạ
?? Gieo một con xúc xắc 6 mặt một lần. Hãy liệt kê các kết quả có thể và tìm các kết quả thuận lợi cho các biến cố:
a) $A$: "Mặt xuất hiện có số chấm là số chẵn";
b) $B$: "Mặt xuất hiện có số chấm là số nguyên tố".
=> Các kết quả có thể khi gieo xúc xắc là $6$ kết quả: $1; 2; 3; 4; 5; 6$.
=> a) Các số chẵn trong tập trên là $2; 4; 6$. Vậy có $3$ kết quả thuận lợi cho biến cố $A$ là $2; 4; 6$.
=> b) Các số nguyên tố trong tập trên là $2; 3; 5$ (lưu ý $1$ không phải số nguyên tố). Vậy có $3$ kết quả thuận lợi cho biến cố $B$ là $2; 3; 5$.
?? Một hộp có $12$ chiếc thẻ cùng loại, mỗi thẻ ghi một trong các số $1; 2; \ldots; 12$ (hai thẻ khác nhau ghi hai số khác nhau). Rút ngẫu nhiên một thẻ trong hộp. Đếm số kết quả có thể và liệt kê các kết quả thuận lợi cho biến cố $C$: "Số ghi trên thẻ là bội của $3$".
=> Có $12$ kết quả có thể là $1; 2; 3; \ldots; 12$.
=> Các số là bội của $3$ trong từ $1$ đến $12$ gồm: $3; 6; 9; 12$.
=> Vậy có $4$ kết quả thuận lợi cho biến cố $C$ là $3; 6; 9; 12$.
?? Viết ngẫu nhiên một số tự nhiên có hai chữ số. Có bao nhiêu kết quả có thể? Có bao nhiêu kết quả thuận lợi cho biến cố $D$: "Số được viết chia hết cho $10$"?
=> Các số tự nhiên có hai chữ số là $10; 11; 12; \ldots; 99$.
=> Số kết quả có thể là: $(99 - 10) : 1 + 1 = 90$ kết quả.
=> Các số có hai chữ số chia hết cho $10$ là: $10; 20; 30; 40; 50; 60; 70; 80; 90$.
=> Vậy có $9$ kết quả thuận lợi cho biến cố $D$.
?? Một đội văn nghệ có $3$ bạn nam (An, Bình, Cường) và $2$ bạn nữ (Dung, Hà). Chọn ngẫu nhiên $1$ bạn làm nhóm trưởng. Có bao nhiêu kết quả có thể và bao nhiêu kết quả thuận lợi cho biến cố $E$: "Bạn được chọn là nữ"?
=> Có $3 + 2 = 5$ kết quả có thể là: An, Bình, Cường, Dung, Hà.
=> Biến cố $E$ xảy ra khi chọn được Dung hoặc Hà, nên có $2$ kết quả thuận lợi cho $E$.
### 3. Lỗi hay gặp
x Nhầm số $1$ là số nguyên tố khi đếm kết quả thuận lợi cho biến cố "số nguyên tố". Nhớ: $1$ không là số nguyên tố cũng không là hợp số; các số nguyên tố nhỏ là $2; 3; 5; 7; 11; 13; \ldots$
x Đếm sai số số tự nhiên từ $a$ đến $b$: lấy $b - a$ thay vì $b - a + 1$. Ví dụ từ $10$ đến $99$ có $99 - 10 + 1 = 90$ số, không phải $89$.
### 4. Mẹo nhớ
> Đọc kĩ biến cố để biết điều kiện chọn: số chẵn, số lẻ, số nguyên tố, bội, ước, chia hết cho $k$, …
> Công thức đếm số phần tử của dãy cách đều $d$: $\dfrac{\text{Số cuối} - \text{Số đầu}}{d} + 1$.

## Bài 31. Cách tính xác suất của biến cố bằng tỉ số
### 1. Lý thuyết trọng tâm
- Khi thực hiện một hành động, thực nghiệm mà mọi kết quả có thể đều có khả năng xảy ra như nhau, ta gọi các kết quả có thể đó là <b>đồng khả năng</b>.
! <b>Công thức tính xác suất của biến cố $E$ (khi các kết quả có thể là đồng khả năng):</b>
! $P(E) = \dfrac{\text{Số kết quả thuận lợi cho } E}{\text{Tổng số kết quả có thể}} = \dfrac{n(E)}{n}$
- <b>Các tính chất cơ bản của xác suất:</b>
- Với mọi biến cố $E$, ta luôn có $0 \le P(E) \le 1$.
- Nếu $E$ là <b>biến cố không thể</b> thì $P(E) = 0$.
- Nếu $E$ là <b>biến cố chắc chắn</b> thì $P(E) = 1$.
- Xác suất có thể viết dưới dạng <b>phân số tối giản</b>, <b>số thập phân</b> hoặc <b>phần trăm</b> (ví dụ $\dfrac{1}{4} = 0,25 = 25\%$).
- <b>Quy trình 3 bước tính xác suất $P(E)$:</b>
- <b>Bước 1:</b> Xác định tổng số kết quả có thể $n$ và khẳng định các kết quả đó đồng khả năng (nhờ từ khoá: đồng xu cân đối, xúc xắc cân đối và đồng chất, rút ngẫu nhiên các thẻ giống hệt nhau, …).
- <b>Bước 2:</b> Đếm số kết quả thuận lợi $m$ cho biến cố $E$.
- <b>Bước 3:</b> Tính tỉ số $P(E) = \dfrac{m}{n}$ và rút gọn.
### 2. Ví dụ minh hoạ
?? Gieo một con xúc xắc cân đối và đồng chất một lần. Tính xác suất của các biến cố:
a) $A$: "Mặt xuất hiện có số chấm chia hết cho $2$";
b) $B$: "Mặt xuất hiện có số chấm lớn hơn $4$";
c) $C$: "Mặt xuất hiện có số chấm bằng $7$".
=> Vì xúc xắc cân đối và đồng chất nên $6$ kết quả có thể ($1; 2; 3; 4; 5; 6$) là đồng khả năng.
=> a) Các kết quả thuận lợi cho $A$ là $2; 4; 6$ (gồm $3$ kết quả). Vậy $P(A) = \dfrac{3}{6} = \dfrac{1}{2}$.
=> b) Các kết quả thuận lợi cho $B$ là $5; 6$ (gồm $2$ kết quả). Vậy $P(B) = \dfrac{2}{6} = \dfrac{1}{3}$.
=> c) Không có mặt nào có $7$ chấm ($C$ là biến cố không thể), nên có $0$ kết quả thuận lợi. Vậy $P(C) = \dfrac{0}{6} = 0$.
?? Một hộp có $5$ quả bóng xanh, $3$ quả bóng đỏ và $2$ quả bóng vàng có cùng kích thước và khối lượng. Lấy ngẫu nhiên một quả bóng từ hộp. Tính xác suất để lấy được: a) quả bóng màu đỏ; b) quả bóng không phải màu vàng.
=> Tổng số quả bóng trong hộp là $5 + 3 + 2 = 10$ quả. Vì các quả bóng giống nhau về kích thước, khối lượng nên $10$ kết quả lấy bóng là đồng khả năng.
=> a) Có $3$ quả bóng đỏ nên xác suất lấy được bóng đỏ là $\dfrac{3}{10} = 0,3$.
=> b) Số quả bóng không phải màu vàng là $5 + 3 = 8$ quả. Xác suất lấy được bóng không phải màu vàng là $\dfrac{8}{10} = \dfrac{4}{5} = 0,8$.
?? Chọn ngẫu nhiên một số tự nhiên có hai chữ số. Tính xác suất của biến cố $M$: "Số được chọn là số chính phương".
=> Các số có hai chữ số từ $10$ đến $99$ gồm $90$ số, có khả năng được chọn như nhau.
=> Các số chính phương có hai chữ số là: $4^2 = 16$, $5^2 = 25$, $6^2 = 36$, $7^2 = 49$, $8^2 = 64$, $9^2 = 81$. Có $6$ kết quả thuận lợi cho $M$.
=> Vậy $P(M) = \dfrac{6}{90} = \dfrac{1}{15}$.
?? Lớp 8A có $40$ học sinh, trong đó có $18$ học sinh nam và $22$ học sinh nữ. Giáo viên gọi ngẫu nhiên một học sinh lên bảng. Tính xác suất để học sinh được gọi là nữ.
=> Có $40$ kết quả có thể đồng khả năng.
=> Có $22$ kết quả thuận lợi cho biến cố gọi được học sinh nữ.
=> Xác suất cần tìm là $\dfrac{22}{40} = \dfrac{11}{20} = 0,55 = 55\%$.
### 3. Lỗi hay gặp
x Áp dụng công thức tỉ số khi các kết quả <b>không đồng khả năng</b> (ví dụ trong hộp có $5$ bi đỏ và $1$ bi xanh, nói có $2$ màu nên xác suất lấy bi xanh là $\dfrac{1}{2}$ — sai! Đúng phải xét $6$ viên bi đồng khả năng, xác suất là $\dfrac{1}{6}$).
x Tính ra xác suất lớn hơn $1$ hoặc âm mà không kiểm tra lại. Xác suất luôn nằm trong đoạn từ $0$ đến $1$.
x Quên rút gọn phân số ở kết quả cuối cùng.
### 4. Mẹo nhớ
> Xác suất = <b>Thuận lợi / Tổng số</b> (tử luôn nhỏ hơn hoặc bằng mẫu, nên $0 \le P(E) \le 1$).
> Khi tính xác suất biến cố "không phải $A$", lấy $1 - P(A)$ hoặc lấy (Tổng số $-$ số kết quả của $A$) chia cho Tổng số.

## Bài 32. Mối liên hệ giữa xác suất thực nghiệm với xác suất và ứng dụng
### 1. Lý thuyết trọng tâm
- Thực hiện lặp đi lặp lại một hoạt động, thực nghiệm $n$ lần và ghi nhận có $k$ lần xảy ra biến cố $E$.
! <b>Xác suất thực nghiệm</b> của biến cố $E$ sau $n$ lần thực hiện là tỉ số: $\dfrac{k}{n}$ (số lần biến cố $E$ xảy ra chia cho tổng số lần thực hiện).
! <b>Mối liên hệ giữa xác suất thực nghiệm và xác suất (lí thuyết):</b> Khi số lần thực hiện hoạt động, thực nghiệm $n$ <b>càng lớn</b> thì xác suất thực nghiệm $\dfrac{k}{n}$ càng gần với xác suất $P(E)$ của biến cố $E$.
- <b>Ứng dụng thực tiễn (Ước lượng):</b>
- <b>Ứng dụng 1 – Ước lượng xác suất:</b> Khi không thể tính trực tiếp $P(E)$ bằng công thức tỉ số (do các kết quả không đồng khả năng hoặc không biết rõ cấu trúc), ta thực hiện phép thử $n$ lần (với $n$ đủ lớn) rồi dùng xác suất thực nghiệm $\dfrac{k}{n}$ để ước lượng $P(E)$: $P(E) \approx \dfrac{k}{n}$.
- <b>Ứng dụng 2 – Dự đoán số lần xảy ra / số phần tử:</b> Nếu biết xác suất $P(E)$ (hoặc ước lượng được $P(E) \approx p$), thì trong $N$ lần thử mới (hoặc trong một quần thể có $N$ đối tượng), số lần biến cố $E$ xảy ra được dự đoán xấp xỉ $N \cdot p$.
- Ngược lại, trong bài toán ước lượng tổng số cá trong hồ (phương pháp đánh dấu – bắt lại): nếu đánh dấu $M$ con cá rồi thả lại, sau đó bắt ngẫu nhiên $n$ con thấy có $k$ con được đánh dấu, thì $\dfrac{M}{N} \approx \dfrac{k}{n} \Rightarrow N \approx \dfrac{M \cdot n}{k}$.
### 2. Ví dụ minh hoạ
?? Gieo một con xúc xắc cân đối $100$ lần, người ta thấy mặt $6$ chấm xuất hiện $18$ lần.
a) Tính xác suất thực nghiệm của biến cố $A$: "Xuất hiện mặt $6$ chấm".
b) So sánh xác suất thực nghiệm đó với xác suất lí thuyết $P(A)$.
=> a) Xác suất thực nghiệm của biến cố $A$ là: $\dfrac{18}{100} = 0,18$.
=> b) Xác suất lí thuyết của biến cố $A$ là: $P(A) = \dfrac{1}{6} \approx 0,167$.
=> Nhận xét: Xác suất thực nghiệm $0,18$ khá gần với xác suất lí thuyết $0,167$. Nếu gieo càng nhiều lần hơn nữa, hai số này sẽ càng xấp xỉ nhau hơn.
?? Kiểm tra ngẫu nhiên $250$ bóng đèn do một nhà máy sản xuất thì thấy có $5$ bóng đèn bị lỗi.
a) Hãy ước lượng xác suất để một bóng đèn do nhà máy đó sản xuất bị lỗi.
b) Nếu nhà máy sản xuất một lô hàng gồm $10\,000$ bóng đèn thì dự đoán có khoảng bao nhiêu bóng đèn bị lỗi?
=> a) Xác suất thực nghiệm của biến cố "bóng đèn bị lỗi" là $\dfrac{5}{250} = \dfrac{1}{50} = 0,02$ (hay $2\%$).
=> Do đó ước lượng xác suất một bóng đèn bị lỗi là khoảng $0,02$.
=> b) Trong $10\,000$ bóng đèn, số bóng đèn dự đoán bị lỗi là: $10\,000 \cdot 0,02 = 200$ (bóng đèn).
?? Một xạ thủ bắn $40$ phát súng vào bia thì có $34$ phát trúng đích. Nếu xạ thủ đó bắn $200$ phát súng tiếp theo (với cùng phong độ), hãy dự đoán số phát trúng đích.
=> Xác suất thực nghiệm bắn trúng đích là $\dfrac{34}{40} = 0,85$.
=> Ước lượng xác suất trúng đích trong mỗi lần bắn là $p \approx 0,85$.
=> Trong $200$ phát súng tiếp theo, số phát trúng đích dự đoán là: $200 \cdot 0,85 = 170$ (phát).
?? Để ước lượng số cá trong một hồ, người ta bắt lên $120$ con cá, đánh dấu rồi thả lại xuống hồ. Vài ngày sau, người ta bắt ngẫu nhiên $100$ con cá thì thấy có $8$ con đã được đánh dấu. Ước lượng tổng số cá có trong hồ.
=> Gọi $N$ là tổng số cá trong hồ. Xác suất bắt được một con cá có đánh dấu là $P = \dfrac{120}{N}$.
=> Xác suất thực nghiệm bắt được cá có đánh dấu trong lần bắt sau là $\dfrac{8}{100} = 0,08$.
=> Vì số cá bắt lên khá lớn nên $\dfrac{120}{N} \approx 0,08 \Rightarrow N \approx \dfrac{120}{0,08} = 1500$.
=> Vậy ước lượng trong hồ có khoảng $1500$ con cá.
### 3. Lỗi hay gặp
x Nhầm lẫn giữa <b>xác suất thực nghiệm</b> (thay đổi tuỳ theo kết quả thí nghiệm) và <b>xác suất lí thuyết</b> (là một hằng số xác định). Ví dụ tung đồng xu $10$ lần ra $7$ mặt ngửa thì xác suất thực nghiệm là $0,7$, còn xác suất lí thuyết vẫn là $0,5$.
x Dùng số lần thử $n$ quá nhỏ (ví dụ chỉ thử $2$ hay $3$ lần) để ước lượng xác suất cho cả quần thể lớn sẽ gây sai số rất lớn.
### 4. Mẹo nhớ
> $n$ càng lớn → xác suất thực nghiệm $\dfrac{k}{n}$ càng sát xác suất lí thuyết $P(E)$.
> Dự đoán số lần xảy ra trong $N$ phép thử mới: lấy $N \times (\text{xác suất thực nghiệm})$.

# Chương IX. Tam giác đồng dạng
## Bài 33. Hai tam giác đồng dạng
### 1. Lý thuyết trọng tâm
! <b>Định nghĩa:</b> Tam giác $A'B'C'$ gọi là <b>đồng dạng</b> với tam giác $ABC$ nếu các góc tương ứng bằng nhau và các cạnh tương ứng tỉ lệ:
! $\triangle A'B'C' \sim \triangle ABC \Leftrightarrow \widehat{A'} = \widehat{A},\ \widehat{B'} = \widehat{B},\ \widehat{C'} = \widehat{C}$ và $\dfrac{A'B'}{AB} = \dfrac{B'C'}{BC} = \dfrac{C'A'}{CA} = k$.
- Số $k$ gọi là <b>tỉ số đồng dạng</b> của $\triangle A'B'C'$ với $\triangle ABC$.
- <b>Lưu ý quan trọng về thứ tự đỉnh:</b> Khi viết $\triangle A'B'C' \sim \triangle ABC$, các đỉnh tương ứng phải viết theo đúng thứ tự ($A' \leftrightarrow A,\ B' \leftrightarrow B,\ C' \leftrightarrow C$).
- <b>Tính chất của tam giác đồng dạng:</b>
- Mỗi tam giác đồng dạng với chính nó theo tỉ số $k = 1$.
- Nếu $\triangle A'B'C' \sim \triangle ABC$ theo tỉ số $k$ thì $\triangle ABC \sim \triangle A'B'C'$ theo tỉ số $\dfrac{1}{k}$.
- Tính chất bắc cầu: Nếu $\triangle A'B'C' \sim \triangle A''B''C''$ và $\triangle A''B''C'' \sim \triangle ABC$ thì $\triangle A'B'C' \sim \triangle ABC$.
- Hai tam giác bằng nhau thì đồng dạng với nhau theo tỉ số $k = 1$.
! <b>Định lí (tạo tam giác đồng dạng từ đường thẳng song song):</b> Nếu một đường thẳng cắt hai cạnh của một tam giác và song song với cạnh còn lại thì nó tạo thành một tam giác mới đồng dạng với tam giác đã cho.
- Cụ thể: Trong $\triangle ABC$, nếu $MN \parallel BC$ ($M \in AB,\ N \in AC$) thì $\triangle AMN \sim \triangle ABC$.
- <b>Chú ý:</b> Định lí trên cũng đúng trong trường hợp đường thẳng cắt phần kéo dài hai cạnh của tam giác và song song với cạnh còn lại.
- Tỉ số chu vi của hai tam giác đồng dạng bằng tỉ số đồng dạng: nếu $\triangle A'B'C' \sim \triangle ABC$ theo tỉ số $k$ thì $\dfrac{C_{A'B'C'}}{C_{ABC}} = k$.
### 2. Ví dụ minh hoạ
?? Cho $\triangle ABC \sim \triangle MNP$ theo tỉ số đồng dạng $k = \dfrac{2}{3}$. Biết $AB = 4\ \text{cm}$, $BC = 6\ \text{cm}$, $\widehat{A} = 50^\circ$, $\widehat{P} = 70^\circ$. Tính độ dài $MN$, $NP$ và số đo các góc $\widehat{M}$, $\widehat{C}$, $\widehat{B}$.
=> Vì $\triangle ABC \sim \triangle MNP$ theo tỉ số $k = \dfrac{2}{3}$ nên:
=> $\dfrac{AB}{MN} = \dfrac{BC}{NP} = \dfrac{2}{3}$.
=> Suy ra $MN = \dfrac{3}{2}AB = \dfrac{3}{2} \cdot 4 = 6\ (\text{cm})$; $NP = \dfrac{3}{2}BC = \dfrac{3}{2} \cdot 6 = 9\ (\text{cm})$.
=> Các góc tương ứng bằng nhau: $\widehat{M} = \widehat{A} = 50^\circ$, $\widehat{C} = \widehat{P} = 70^\circ$.
=> Trong $\triangle ABC$: $\widehat{B} = 180^\circ - (\widehat{A} + \widehat{C}) = 180^\circ - (50^\circ + 70^\circ) = 60^\circ$.
?? Cho $\triangle ABC$ có $AB = 9\ \text{cm}$, $AC = 12\ \text{cm}$, $BC = 15\ \text{cm}$. Trên cạnh $AB$ lấy điểm $M$ sao cho $AM = 3\ \text{cm}$. Kẻ đường thẳng qua $M$ song song với $BC$, cắt $AC$ tại $N$. Tính độ dài $AN$ và $MN$.
=> Vì $MN \parallel BC$ ($M \in AB,\ N \in AC$) nên theo định lí ta có $\triangle AMN \sim \triangle ABC$.
=> Suy ra $\dfrac{AM}{AB} = \dfrac{AN}{AC} = \dfrac{MN}{BC}$.
=> Thay số: $\dfrac{3}{9} = \dfrac{AN}{12} = \dfrac{MN}{15} \Rightarrow \dfrac{1}{3} = \dfrac{AN}{12} = \dfrac{MN}{15}$.
=> Do đó $AN = \dfrac{12}{3} = 4\ (\text{cm})$ và $MN = \dfrac{15}{3} = 5\ (\text{cm})$.
?? Cho $\triangle DEF \sim \triangle ABC$ với tỉ số đồng dạng $k = \dfrac{3}{5}$. Biết chu vi $\triangle ABC$ bằng $30\ \text{cm}$. Tính chu vi $\triangle DEF$.
=> Vì $\triangle DEF \sim \triangle ABC$ theo tỉ số $k = \dfrac{3}{5}$ nên $\dfrac{DE}{AB} = \dfrac{EF}{BC} = \dfrac{FD}{CA} = \dfrac{3}{5}$.
=> Áp dụng tính chất dãy tỉ số bằng nhau: $\dfrac{DE + EF + FD}{AB + BC + CA} = \dfrac{3}{5}$, tức $\dfrac{C_{DEF}}{C_{ABC}} = \dfrac{3}{5}$.
=> Suy ra $C_{DEF} = \dfrac{3}{5} \cdot 30 = 18\ (\text{cm})$.
### 3. Lỗi hay gặp
x Viết sai thứ tự đỉnh tương ứng khi kí hiệu hai tam giác đồng dạng, dẫn đến lập sai tỉ lệ thức các cạnh.
x Nhầm tỉ số đồng dạng của $\triangle A'B'C'$ với $\triangle ABC$ thành $\dfrac{AB}{A'B'}$. Đúng: tam giác nào đọc trước thì cạnh của nó nằm ở <b>tử số</b>: $k = \dfrac{A'B'}{AB}$.
### 4. Mẹo nhớ
> Khi đã viết đúng thứ tự $\triangle A'B'C' \sim \triangle ABC$, đọc cặp chữ cái ở cùng vị trí để lập tỉ số: $\dfrac{12}{12} = \dfrac{23}{23} = \dfrac{13}{13}$, tức $\dfrac{A'B'}{AB} = \dfrac{B'C'}{BC} = \dfrac{A'C'}{AC}$.
> Hễ thấy <b>song song</b> trong tam giác → nghĩ ngay tới hai tam giác đồng dạng.

## Bài 34. Ba trường hợp đồng dạng của hai tam giác
### 1. Lý thuyết trọng tâm
- Thay vì phải kiểm tra cả $3$ cặp góc bằng nhau và $3$ cặp cạnh tỉ lệ theo định nghĩa, ta chỉ cần kiểm tra một trong ba trường hợp sau:
! <b>Trường hợp 1 (cạnh – cạnh – cạnh, viết tắt c.c.c):</b> Nếu ba cạnh của tam giác này tỉ lệ với ba cạnh của tam giác kia thì hai tam giác đó đồng dạng với nhau.
- $\dfrac{A'B'}{AB} = \dfrac{B'C'}{BC} = \dfrac{C'A'}{CA} \Rightarrow \triangle A'B'C' \sim \triangle ABC\ (\text{c.c.c})$.
! <b>Trường hợp 2 (cạnh – góc – cạnh, viết tắt c.g.c):</b> Nếu hai cạnh của tam giác này tỉ lệ với hai cạnh của tam giác kia và <b>hai góc tạo bởi các cặp cạnh đó</b> bằng nhau thì hai tam giác đó đồng dạng với nhau.
- $\dfrac{A'B'}{AB} = \dfrac{A'C'}{AC}$ và $\widehat{A'} = \widehat{A} \Rightarrow \triangle A'B'C' \sim \triangle ABC\ (\text{c.g.c})$.
! <b>Trường hợp 3 (góc – góc, viết tắt g.g):</b> Nếu hai góc của tam giác này lần lượt bằng hai góc của tam giác kia thì hai tam giác đó đồng dạng với nhau.
- $\widehat{A'} = \widehat{A}$ và $\widehat{B'} = \widehat{B} \Rightarrow \triangle A'B'C' \sim \triangle ABC\ (\text{g.g})$.
| Trường hợp | Dữ kiện cần chứng minh | Ứng dụng phổ biến |
| c.c.c | $3$ cặp cạnh tỉ lệ | Biết độ dài cả $3$ cạnh của mỗi tam giác |
| c.g.c | $2$ cặp cạnh tỉ lệ + góc <b>xen giữa</b> bằng nhau | Có góc chung hoặc góc đối đỉnh kèm độ dài $2$ cạnh kề |
| g.g | $2$ cặp góc tương ứng bằng nhau | Phổ biến nhất: có góc chung, góc vuông, góc so le trong/đồng vị |
- <b>Hệ quả quan trọng về đường cao và diện tích:</b> Nếu $\triangle A'B'C' \sim \triangle ABC$ theo tỉ số $k$ thì tỉ số hai đường cao tương ứng bằng $k$, và tỉ số diện tích bằng $k^2$: $\dfrac{S_{A'B'C'}}{S_{ABC}} = k^2$.
### 2. Ví dụ minh hoạ
?? Cho $\triangle ABC$ có $AB = 6\ \text{cm}$, $BC = 9\ \text{cm}$, $CA = 12\ \text{cm}$ và $\triangle MNP$ có $MN = 4\ \text{cm}$, $NP = 6\ \text{cm}$, $PM = 8\ \text{cm}$. Chứng minh $\triangle MNP \sim \triangle ABC$.
=> Sắp xếp các cạnh theo thứ tự tăng dần: $\triangle MNP$ có $4; 6; 8$; $\triangle ABC$ có $6; 9; 12$.
=> Xét các tỉ số: $\dfrac{MN}{AB} = \dfrac{4}{6} = \dfrac{2}{3}$; $\dfrac{NP}{BC} = \dfrac{6}{9} = \dfrac{2}{3}$; $\dfrac{PM}{CA} = \dfrac{8}{12} = \dfrac{2}{3}$.
=> Suy ra $\dfrac{MN}{AB} = \dfrac{NP}{BC} = \dfrac{PM}{CA} = \dfrac{2}{3}$.
=> Vậy $\triangle MNP \sim \triangle ABC$ (c.c.c).
?? Cho $\triangle ABC$ có $AB = 4\ \text{cm}$, $AC = 6\ \text{cm}$. Trên cạnh $AB$ lấy $D$ sao cho $AD = 3\ \text{cm}$, trên cạnh $AC$ lấy $E$ sao cho $AE = 2\ \text{cm}$. Chứng minh $\triangle ADE \sim \triangle ACB$.
=> Xét $\triangle ADE$ và $\triangle ACB$:
=> Có $\widehat{A}$ là góc chung.
=> Xét tỉ số các cạnh kề góc $A$: $\dfrac{AD}{AC} = \dfrac{3}{6} = \dfrac{1}{2}$ và $\dfrac{AE}{AB} = \dfrac{2}{4} = \dfrac{1}{2}$.
=> Suy ra $\dfrac{AD}{AC} = \dfrac{AE}{AB}$ và $\widehat{A}$ chung.
=> Vậy $\triangle ADE \sim \triangle ACB$ (c.g.c).
?? Cho $\triangle ABC$ có hai đường cao $BD$ và $CE$ cắt nhau tại $H$ ($D \in AC,\ E \in AB$). Chứng minh: a) $\triangle ABD \sim \triangle ACE$; b) $AB \cdot AE = AC \cdot AD$.
=> a) Xét $\triangle ABD$ và $\triangle ACE$: có $\widehat{ADB} = \widehat{AEC} = 90^\circ$ (do $BD \perp AC,\ CE \perp AB$) và $\widehat{A}$ chung.
=> Vậy $\triangle ABD \sim \triangle ACE$ (g.g).
=> b) Từ $\triangle ABD \sim \triangle ACE$ suy ra $\dfrac{AB}{AC} = \dfrac{AD}{AE}$.
=> Nhân chéo ta được $AB \cdot AE = AC \cdot AD$ (điều phải chứng minh).
?? Cho hình thang $ABCD$ ($AB \parallel CD$) có hai đường chéo $AC$ và $BD$ cắt nhau tại $O$. Biết $AB = 4\ \text{cm}$, $CD = 10\ \text{cm}$, $OA = 2\ \text{cm}$. Tính độ dài $OC$.
=> Xét $\triangle OAB$ và $\triangle OCD$:
=> Vì $AB \parallel CD$ nên $\widehat{OAB} = \widehat{OCD}$ (so le trong) và $\widehat{OBA} = \widehat{ODC}$ (so le trong).
=> Suy ra $\triangle OAB \sim \triangle OCD$ (g.g).
=> Do đó $\dfrac{OA}{OC} = \dfrac{AB}{CD} \Rightarrow \dfrac{2}{OC} = \dfrac{4}{10} \Rightarrow OC = \dfrac{2 \cdot 10}{4} = 5\ (\text{cm})$.
### 3. Lỗi hay gặp
x Dùng trường hợp c.g.c nhưng góc bằng nhau lại <b>không xen giữa</b> hai cặp cạnh tỉ lệ.
x Khi chứng minh đồng dạng c.c.c, ghép nhầm cạnh ngắn của tam giác này với cạnh dài của tam giác kia. Luôn sắp xếp độ dài 3 cạnh mỗi tam giác từ bé đến lớn trước khi lập tỉ số.
x Để chứng minh đẳng thức tích $AB \cdot AE = AC \cdot AD$, không biết ghép thành tỉ lệ thức $\dfrac{AB}{AC} = \dfrac{AD}{AE}$ để chọn đúng cặp tam giác đồng dạng.
### 4. Mẹo nhớ
> Muốn chứng minh đẳng thức tích $a \cdot b = c \cdot d$ → viết thành tỉ lệ thức $\dfrac{a}{c} = \dfrac{d}{b}$ → đọc hai tam giác theo hàng ngang (tử với tử, mẫu với mẫu) hoặc hàng dọc (cạnh của phân số trái và phân số phải).
> Trường hợp <b>g.g</b> được dùng nhiều nhất trong bài tập hình học: hãy tìm góc chung, góc vuông, góc đối đỉnh, góc so le trong/đồng vị.

## Bài 35. Định lí Pythagore và ứng dụng
### 1. Lý thuyết trọng tâm
! <b>Định lí Pythagore:</b> Trong một tam giác vuông, bình phương của cạnh huyền bằng tổng các bình phương của hai cạnh góc vuông.
! Nếu $\triangle ABC$ vuông tại $A$ thì $BC^2 = AB^2 + AC^2$.
- Từ đó tính cạnh góc vuông khi biết cạnh huyền và cạnh góc vuông kia: $AB^2 = BC^2 - AC^2$ và $AC^2 = BC^2 - AB^2$.
! <b>Định lí Pythagore đảo:</b> Nếu một tam giác có bình phương của một cạnh bằng tổng các bình phương của hai cạnh kia thì tam giác đó là <b>tam giác vuông</b> (góc vuông là góc đối diện với cạnh lớn nhất).
- Cụ thể: Nếu $\triangle ABC$ có $BC^2 = AB^2 + AC^2$ thì $\triangle ABC$ vuông tại $A$ ($\widehat{A} = 90^\circ$).
- <b>Một số bộ ba số Pythagore thường gặp</b> (giúp tính nhẩm nhanh):
| Bộ ba cơ bản | Các bội thường gặp |
| $(3;\ 4;\ 5)$ | $(6;\ 8;\ 10)$, $(9;\ 12;\ 15)$, $(12;\ 16;\ 20)$, $(15;\ 20;\ 25)$ |
| $(5;\ 12;\ 13)$ | $(10;\ 24;\ 26)$ |
| $(8;\ 15;\ 17)$ | $(16;\ 30;\ 34)$ |
| $(7;\ 24;\ 25)$ | |
- <b>Ứng dụng thực tế:</b> Tính khoảng cách giữa hai điểm không đo trực tiếp được, tính đường chéo màn hình TV/hình chữ nhật, tính chiều cao vật thể (thang tựa vào tường, cây bị gãy ngang thân), kiểm tra góc vuông trong xây dựng.
### 2. Ví dụ minh hoạ
?? Cho $\triangle ABC$ vuông tại $A$ có $AB = 6\ \text{cm}$, $AC = 8\ \text{cm}$. Tính độ dài cạnh huyền $BC$.
=> Áp dụng định lí Pythagore cho $\triangle ABC$ vuông tại $A$:
=> $BC^2 = AB^2 + AC^2 = 6^2 + 8^2 = 36 + 64 = 100$.
=> Vì $BC > 0$ nên $BC = \sqrt{100} = 10\ (\text{cm})$.
?? Cho $\triangle MNP$ vuông tại $M$ có cạnh huyền $NP = 13\ \text{cm}$ và cạnh $MN = 5\ \text{cm}$. Tính độ dài cạnh $MP$.
=> Áp dụng định lí Pythagore cho $\triangle MNP$ vuông tại $M$:
=> $MN^2 + MP^2 = NP^2 \Rightarrow MP^2 = NP^2 - MN^2 = 13^2 - 5^2 = 169 - 25 = 144$.
=> Vì $MP > 0$ nên $MP = \sqrt{144} = 12\ (\text{cm})$.
?? Tam giác $DEF$ có $DE = 7\ \text{cm}$, $EF = 24\ \text{cm}$, $DF = 25\ \text{cm}$ có phải là tam giác vuông không? Nếu có thì vuông tại đỉnh nào?
=> Cạnh lớn nhất là $DF = 25\ \text{cm}$. Ta tính: $DF^2 = 25^2 = 625$.
=> Tổng bình phương hai cạnh còn lại: $DE^2 + EF^2 = 7^2 + 24^2 = 49 + 576 = 625$.
=> Suy ra $DF^2 = DE^2 + EF^2$.
=> Theo định lí Pythagore đảo, $\triangle DEF$ là tam giác vuông tại $E$ (đỉnh đối diện cạnh $DF$).
?? Một chiếc thang dài $5\ \text{m}$ tựa vào một bức tường thẳng đứng. Chân thang cách chân tường $3\ \text{m}$. Hỏi đầu trên của thang ở độ cao bao nhiêu mét so với mặt đất?
=> Thang, tường và mặt đất tạo thành một tam giác vuông có cạnh huyền bằng $5\ \text{m}$ (chiều dài thang) và một cạnh góc vuông bằng $3\ \text{m}$ (khoảng cách từ chân thang đến chân tường).
=> Gọi độ cao đầu thang so với mặt đất là $h\ (\text{m},\ h > 0)$.
=> Theo định lí Pythagore: $h^2 + 3^2 = 5^2 \Rightarrow h^2 = 25 - 9 = 16 \Rightarrow h = 4\ (\text{m})$.
=> Vậy đầu trên của thang cách mặt đất $4\ \text{m}$.
### 3. Lỗi hay gặp
x Nhầm vị trí cạnh huyền: luôn viết $BC^2 = AB^2 + AC^2$ kể cả khi tam giác vuông tại $B$ hoặc $C$. Đúng: cạnh huyền luôn là cạnh đối diện với góc vuông.
x Quên lấy căn bậc hai ở bước cuối (tính ra $BC^2 = 100$ rồi kết luận $BC = 100\ \text{cm}$).
x Viết sai $\sqrt{a^2 + b^2} = a + b$ (ví dụ $\sqrt{6^2 + 8^2} = 6 + 8 = 14$). Đúng: phải tính $6^2 + 8^2 = 100$ rồi mới lấy căn được $10$.
### 4. Mẹo nhớ
> Cạnh huyền (dài nhất) đứng một mình một vế: $(\text{Huyền})^2 = (\text{Góc vuông 1})^2 + (\text{Góc vuông 2})^2$.
> Thuộc nằm lòng 3 bộ số vàng: $3 - 4 - 5$, $5 - 12 - 13$, $8 - 15 - 17$.

## Bài 36. Các trường hợp đồng dạng của hai tam giác vuông
### 1. Lý thuyết trọng tâm
- Hai tam giác vuông đã có sẵn một cặp góc bằng nhau (cùng bằng $90^\circ$). Do đó, từ $3$ trường hợp đồng dạng của tam giác thường và định lí Pythagore, ta có các trường hợp đồng dạng riêng của hai tam giác vuông:
! <b>Trường hợp 1 (một góc nhọn):</b> Nếu tam giác vuông này có <b>một góc nhọn</b> bằng góc nhọn của tam giác vuông kia thì hai tam giác vuông đó đồng dạng với nhau (suy từ trường hợp g.g).
! <b>Trường hợp 2 (hai cạnh góc vuông):</b> Nếu tam giác vuông này có <b>hai cạnh góc vuông</b> tỉ lệ với hai cạnh góc vuông của tam giác vuông kia thì hai tam giác vuông đó đồng dạng với nhau (suy từ trường hợp c.g.c).
! <b>Trường hợp 3 (cạnh huyền – cạnh góc vuông):</b> Nếu <b>cạnh huyền và một cạnh góc vuông</b> của tam giác vuông này tỉ lệ với cạnh huyền và cạnh góc vuông của tam giác vuông kia thì hai tam giác vuông đó đồng dạng với nhau.
- Cụ thể: Xét $\triangle A'B'C'$ vuông tại $A'$ và $\triangle ABC$ vuông tại $A$:
| Trường hợp | Điều kiện cụ thể |
| Góc nhọn | $\widehat{B'} = \widehat{B}$ (hoặc $\widehat{C'} = \widehat{C}$) |
| Hai cạnh góc vuông | $\dfrac{A'B'}{AB} = \dfrac{A'C'}{AC}$ |
| Cạnh huyền – cạnh góc vuông | $\dfrac{B'C'}{BC} = \dfrac{A'B'}{AB}$ (hoặc $\dfrac{B'C'}{BC} = \dfrac{A'C'}{AC}$) |
- <b>Kết quả hay dùng trong tam giác vuông có đường cao:</b> Cho $\triangle ABC$ vuông tại $A$, đường cao $AH\ (H \in BC)$. Khi đó ba tam giác vuông đôi một đồng dạng: $\triangle HBA \sim \triangle HAC \sim \triangle ABC$.
- Từ đó suy ra các hệ thức rất hữu ích: $AB^2 = BH \cdot BC$, $AC^2 = CH \cdot BC$, $AH^2 = HB \cdot HC$, và $AB \cdot AC = AH \cdot BC$.
### 2. Ví dụ minh hoạ
?? Cho $\triangle ABC$ vuông tại $A$ có $AB = 6\ \text{cm}$, $BC = 10\ \text{cm}$ và $\triangle DEF$ vuông tại $D$ có $DE = 9\ \text{cm}$, $EF = 15\ \text{cm}$. Chứng minh $\triangle ABC \sim \triangle DEF$.
=> Xét $\triangle ABC$ (vuông tại $A$) và $\triangle DEF$ (vuông tại $D$):
=> Ta có tỉ số hai cạnh huyền: $\dfrac{BC}{EF} = \dfrac{10}{15} = \dfrac{2}{3}$.
=> Tỉ số hai cạnh góc vuông tương ứng: $\dfrac{AB}{DE} = \dfrac{6}{9} = \dfrac{2}{3}$.
=> Suy ra $\dfrac{BC}{EF} = \dfrac{AB}{DE}$.
=> Vậy $\triangle ABC \sim \triangle DEF$ (cạnh huyền – cạnh góc vuông).
?? Cho $\triangle ABC$ vuông tại $A$, kẻ đường cao $AH$ ($H \in BC$). Biết $AB = 6\ \text{cm}$, $AC = 8\ \text{cm}$. Tính độ dài $BC$, $AH$ và $BH$.
=> Áp dụng định lí Pythagore cho $\triangle ABC$ vuông tại $A$: $BC = \sqrt{6^2 + 8^2} = \sqrt{100} = 10\ (\text{cm})$.
=> Xét $\triangle HBA$ (vuông tại $H$) và $\triangle ABC$ (vuông tại $A$) có $\widehat{B}$ chung $\Rightarrow \triangle HBA \sim \triangle ABC$ (góc nhọn).
=> Suy ra $\dfrac{AH}{AC} = \dfrac{HB}{AB} = \dfrac{AB}{BC}$.
=> Tính $AH$: $\dfrac{AH}{8} = \dfrac{6}{10} \Rightarrow AH = \dfrac{6 \cdot 8}{10} = 4,8\ (\text{cm})$.
=> Tính $BH$: $\dfrac{HB}{6} = \dfrac{6}{10} \Rightarrow HB = \dfrac{36}{10} = 3,6\ (\text{cm})$.
?? Một cột cờ có bóng trên mặt đất dài $6\ \text{m}$. Cùng thời điểm đó, một cái cọc cao $1,5\ \text{m}$ cắm thẳng đứng trên mặt đất có bóng dài $1\ \text{m}$. Tính chiều cao của cột cờ.
=> Vì các tia nắng mặt trời chiếu song song nên góc tạo bởi tia nắng với mặt đất ở hai vị trí là bằng nhau.
=> Hai tam giác vuông tạo bởi (cột cờ – bóng cột cờ – tia nắng) và (cọc – bóng cọc – tia nắng) đồng dạng với nhau theo trường hợp góc nhọn.
=> Gọi chiều cao cột cờ là $h\ (\text{m},\ h > 0)$. Ta có tỉ lệ thức: $\dfrac{h}{1,5} = \dfrac{6}{1} \Rightarrow h = 1,5 \cdot 6 = 9\ (\text{m})$.
=> Vậy cột cờ cao $9\ \text{m}$.
### 3. Lỗi hay gặp
x Nhầm cạnh huyền với cạnh góc vuông khi kiểm tra trường hợp "cạnh huyền – cạnh góc vuông". Cần xác định rõ đỉnh vuông trước khi đọc tên cạnh huyền.
x Viết sai thứ tự đỉnh khi suy ra từ $\triangle HBA \sim \triangle HAC \sim \triangle ABC$: phải đặt đỉnh góc vuông vào đúng vị trí tương ứng ($H \leftrightarrow H \leftrightarrow A$).
### 4. Mẹo nhớ
> Trong tam giác vuông, cứ có $1$ góc nhọn bằng nhau là đồng dạng ngay (không cần xét thêm cạnh).
> Mô hình "tam giác vuông có đường cao $AH$": 3 tam giác vuông $\triangle HBA$, $\triangle HAC$, $\triangle ABC$ luôn đồng dạng đôi một — nhớ kĩ để giải nhanh các bài toán tính đoạn thẳng.

## Bài 37. Hình đồng dạng
### 1. Lý thuyết trọng tâm
! <b>Hình đồng dạng phối cảnh (hình vị tự):</b> Cho điểm $O$ cố định và số $k > 0$. Với mỗi điểm $M$ thuộc hình $\mathcal{H}$, lấy điểm $M'$ trên tia $OM$ sao cho $OM' = k \cdot OM$. Tập hợp các điểm $M'$ tạo thành hình $\mathcal{H}'$ gọi là <b>hình đồng dạng phối cảnh</b> (hay hình vị tự) của hình $\mathcal{H}$ với <b>tâm phối cảnh $O$</b> và <b>tỉ số đồng dạng $k$</b>.
- Khi $k > 1$: hình $\mathcal{H}'$ là hình <b>phóng to</b> của hình $\mathcal{H}$.
- Khi $0 < k < 1$: hình $\mathcal{H}'$ là hình <b>thu nhỏ</b> của hình $\mathcal{H}$.
! <b>Hai hình đồng dạng:</b> Hình $\mathcal{H}'$ gọi là <b>đồng dạng</b> với hình $\mathcal{H}$ nếu $\mathcal{H}'$ bằng một hình đồng dạng phối cảnh của $\mathcal{H}$ (tức là có thể phóng to hoặc thu nhỏ hình $\mathcal{H}$ theo tỉ số $k > 0$, rồi di chuyển/xoay/lật để trùng khít với $\mathcal{H}'$).
- <b>Tính chất của hai hình đồng dạng (tỉ số $k$):</b>
- Tỉ số độ dài của mọi cặp đoạn thẳng tương ứng bằng $k$.
- Các góc tương ứng bằng nhau.
- <b>Một số cặp hình luôn đồng dạng với nhau:</b>
- Hai đường tròn bất kì luôn đồng dạng với nhau (tỉ số đồng dạng bằng tỉ số hai bán kính $\dfrac{R'}{R}$).
- Hai hình vuông bất kì luôn đồng dạng với nhau (tỉ số đồng dạng bằng tỉ số hai cạnh).
- Hai tam giác đều bất kì luôn đồng dạng với nhau.
- <b>Lưu ý:</b> Hai hình chữ nhật bất kì <b>không nhất thiết</b> đồng dạng với nhau; chúng chỉ đồng dạng khi tỉ số chiều dài bằng tỉ số chiều rộng: $\dfrac{a'}{a} = \dfrac{b'}{b}$.
### 2. Ví dụ minh hoạ
?? Cho hình vuông $ABCD$ có cạnh $4\ \text{cm}$ và hình vuông $MNPQ$ có cạnh $10\ \text{cm}$. Hai hình vuông này có đồng dạng không? Nếu có, tìm tỉ số đồng dạng của $MNPQ$ với $ABCD$.
=> Mọi hình vuông đều đồng dạng với nhau.
=> Tỉ số đồng dạng của hình vuông $MNPQ$ với hình vuông $ABCD$ là: $k = \dfrac{10}{4} = \dfrac{5}{2} = 2,5$.
?? Cho hai hình chữ nhật: hình thứ nhất kích thước $4\ \text{cm} \times 6\ \text{cm}$, hình thứ hai kích thước $6\ \text{cm} \times 9\ \text{cm}$. Hai hình chữ nhật này có đồng dạng không?
=> So sánh tỉ số hai chiều rộng và tỉ số hai chiều dài: $\dfrac{6}{4} = \dfrac{3}{2}$ và $\dfrac{9}{6} = \dfrac{3}{2}$.
=> Vì tỉ số các kích thước tương ứng bằng nhau (cùng bằng $\dfrac{3}{2}$) và các góc đều bằng $90^\circ$ nên hai hình chữ nhật này đồng dạng với nhau (theo tỉ số $k = 1,5$).
?? Cho điểm $O$ và đoạn thẳng $AB = 5\ \text{cm}$. Trên tia $OA$ lấy $A'$ sao cho $OA' = 3 \cdot OA$; trên tia $OB$ lấy $B'$ sao cho $OB' = 3 \cdot OB$. Hỏi đoạn thẳng $A'B'$ có phải hình đồng dạng phối cảnh của $AB$ không? Tính độ dài $A'B'$.
=> Đoạn thẳng $A'B'$ là hình đồng dạng phối cảnh của đoạn thẳng $AB$ với tâm phối cảnh $O$ và tỉ số $k = 3$.
=> Theo tính chất hình đồng dạng (hoặc $\triangle OA'B' \sim \triangle OAB$ theo c.g.c với tỉ số $3$): $A'B' = 3 \cdot AB = 3 \cdot 5 = 15\ (\text{cm})$.
?? Một bức ảnh hình chữ nhật kích thước $10\ \text{cm} \times 15\ \text{cm}$ được phóng to thành bức ảnh đồng dạng có chiều rộng $24\ \text{cm}$. Tính chiều dài của bức ảnh sau khi phóng to.
=> Tỉ số phóng to (tỉ số đồng dạng) là: $k = \dfrac{24}{10} = 2,4$.
=> Chiều dài bức ảnh sau khi phóng to là: $15 \cdot 2,4 = 36\ (\text{cm})$.
### 3. Lỗi hay gặp
x Cho rằng hai hình chữ nhật bất kì (hoặc hai hình thoi bất kì) luôn đồng dạng. Đúng: hình chữ nhật phải có tỉ lệ hai cạnh bằng nhau; hình thoi phải có các góc tương ứng bằng nhau.
x Khi phóng to hình chữ nhật theo tỉ số $k = 2$, nhầm rằng diện tích cũng tăng $2$ lần. Đúng: chiều dài tăng $k$ lần, chiều rộng tăng $k$ lần nên diện tích tăng $k^2$ lần (tăng $4$ lần).
### 4. Mẹo nhớ
> Đồng dạng = "cùng hình dáng, có thể khác kích thước" (như bản đồ, ảnh phóng to/thu nhỏ).
> Chắc chắn luôn đồng dạng: mọi <b>đường tròn</b>, mọi <b>hình vuông</b>, mọi <b>tam giác đều</b>.

# Chương X. Một số hình khối trong thực tiễn
## Bài 38. Hình chóp tam giác đều
### 1. Lý thuyết trọng tâm
! <b>Hình chóp tam giác đều</b> là hình chóp có:
- <b>Mặt đáy</b> là một <b>tam giác đều</b>.
- <b>Các mặt bên</b> ($3$ mặt) là những <b>tam giác cân bằng nhau</b>, có chung đỉnh (gọi là đỉnh của hình chóp).
- <b>Các yếu tố cơ bản của hình chóp tam giác đều $S.ABC$:</b>
- Đỉnh: $S$. Có $4$ đỉnh ($S, A, B, C$), $6$ cạnh ($3$ cạnh đáy bằng nhau và $3$ cạnh bên bằng nhau), $4$ mặt ($1$ mặt đáy và $3$ mặt bên).
- <b>Đường cao ($h$):</b> Đoạn thẳng nối đỉnh $S$ với trọng tâm (cũng là tâm đường tròn ngoại tiếp) $O$ của tam giác đáy $ABC$; $SO \perp (ABC)$. Độ dài $SO = h$ là <b>chiều cao</b> của hình chóp.
- <b>Trung đoạn ($d$):</b> Đường cao kẻ từ đỉnh $S$ của mỗi mặt bên (ví dụ $SH \perp BC$ với $H$ là trung điểm $BC$). Tất cả các trung đoạn của hình chóp tam giác đều đều bằng nhau.
! <b>Diện tích xung quanh ($S_{\text{xq}}$):</b> Bằng tích của nửa chu vi đáy với trung đoạn (hoặc tổng diện tích $3$ mặt bên):
! $S_{\text{xq}} = p \cdot d = \dfrac{1}{2} \cdot C_{\text{đáy}} \cdot d = 3 \cdot \left(\dfrac{1}{2} a \cdot d\right) = \dfrac{3}{2} a \cdot d$
- Trong đó $a$ là độ dài cạnh đáy, $p = \dfrac{3a}{2}$ là nửa chu vi đáy, $d$ là độ dài trung đoạn.
! <b>Diện tích toàn phần ($S_{\text{tp}}$):</b> $S_{\text{tp}} = S_{\text{xq}} + S_{\text{đáy}}$.
! <b>Thể tích ($V$):</b> Bằng $\dfrac{1}{3}$ tích của diện tích đáy với chiều cao:
! $V = \dfrac{1}{3} \cdot S_{\text{đáy}} \cdot h$
| Đại lượng | Công thức cho hình chóp tam giác đều | Đơn vị |
| Chu vi đáy | $C_{\text{đáy}} = 3a$ | $\text{cm},\ \text{m}$ |
| Diện tích xung quanh | $S_{\text{xq}} = p \cdot d = \dfrac{3}{2} a d$ | $\text{cm}^2,\ \text{m}^2$ |
| Diện tích toàn phần | $S_{\text{tp}} = S_{\text{xq}} + S_{\text{đáy}}$ | $\text{cm}^2,\ \text{m}^2$ |
| Thể tích | $V = \dfrac{1}{3} S_{\text{đáy}} \cdot h$ | $\text{cm}^3,\ \text{m}^3$ |
### 2. Ví dụ minh hoạ
?? Cho hình chóp tam giác đều $S.ABC$ có cạnh đáy $a = 6\ \text{cm}$ và độ dài trung đoạn $d = 8\ \text{cm}$. Tính diện tích xung quanh của hình chóp.
=> Nửa chu vi đáy của hình chóp là: $p = \dfrac{3 \cdot 6}{2} = 9\ (\text{cm})$.
=> Diện tích xung quanh của hình chóp là: $S_{\text{xq}} = p \cdot d = 9 \cdot 8 = 72\ (\text{cm}^2)$.
?? Cho hình chóp tam giác đều có diện tích đáy $S_{\text{đáy}} = 15\ \text{cm}^2$ và chiều cao $h = 8\ \text{cm}$. Tính thể tích của hình chóp.
=> Áp dụng công thức thể tích hình chóp tam giác đều:
=> $V = \dfrac{1}{3} \cdot S_{\text{đáy}} \cdot h = \dfrac{1}{3} \cdot 15 \cdot 8 = 5 \cdot 8 = 40\ (\text{cm}^3)$.
?? Cho hình chóp tam giác đều $S.ABC$ có cạnh đáy $BC = 10\ \text{cm}$, cạnh bên $SB = 13\ \text{cm}$. Tính độ dài trung đoạn $SH$ ($H$ là trung điểm $BC$) và diện tích xung quanh của hình chóp.
=> Vì $\triangle SBC$ cân tại $S$ và $H$ là trung điểm $BC$ nên $SH \perp BC$ và $HB = \dfrac{BC}{2} = \dfrac{10}{2} = 5\ (\text{cm})$.
=> Áp dụng định lí Pythagore cho $\triangle SHB$ vuông tại $H$:
=> $SH^2 = SB^2 - HB^2 = 13^2 - 5^2 = 169 - 25 = 144 \Rightarrow SH = 12\ (\text{cm})$.
=> Nửa chu vi đáy: $p = \dfrac{3 \cdot 10}{2} = 15\ (\text{cm})$.
=> Diện tích xung quanh: $S_{\text{xq}} = p \cdot SH = 15 \cdot 12 = 180\ (\text{cm}^2)$.
?? Một khối chóp tam giác đều bằng gỗ có thể tích $V = 60\ \text{cm}^3$ và chiều cao $h = 9\ \text{cm}$. Tính diện tích mặt đáy của khối chóp.
=> Từ công thức $V = \dfrac{1}{3} \cdot S_{\text{đáy}} \cdot h$, ta suy ra:
=> $S_{\text{đáy}} = \dfrac{3V}{h} = \dfrac{3 \cdot 60}{9} = \dfrac{180}{9} = 20\ (\text{cm}^2)$.
### 3. Lỗi hay gặp
x Nhầm lẫn giữa <b>chiều cao hình chóp ($h$)</b> và <b>trung đoạn ($d$)</b>: dùng $h$ để tính $S_{\text{xq}}$ hoặc dùng $d$ để tính thể tích $V$. Đúng: $S_{\text{xq}}$ dùng <b>trung đoạn $d$</b>; thể tích $V$ dùng <b>chiều cao $h$</b>.
x Quên hệ số $\dfrac{1}{3}$ khi tính thể tích hình chóp (lấy $V = S_{\text{đáy}} \cdot h$ giống hình lăng trụ đứng).
x Quên chia $2$ khi tính nửa chu vi đáy $p$ (lấy cả chu vi đáy nhân trung đoạn $d$).
### 4. Mẹo nhớ
> Phân biệt rõ: <b>Trung đoạn $d$</b> nằm trên <b>mặt bên</b> (để tính $S_{\text{xq}}$); <b>Chiều cao $h$</b> dựng thẳng đứng từ <b>tâm đáy</b> lên đỉnh (để tính $V$).
> Thể tích hình chóp luôn có chữ số <b>$\dfrac{1}{3}$</b> ở đầu: $V = \dfrac{1}{3} S_{\text{đáy}} \cdot h$.

## Bài 39. Hình chóp tứ giác đều
### 1. Lý thuyết trọng tâm
! <b>Hình chóp tứ giác đều</b> là hình chóp có:
- <b>Mặt đáy</b> là một <b>hình vuông</b>.
- <b>Các mặt bên</b> ($4$ mặt) là những <b>tam giác cân bằng nhau</b>, có chung đỉnh (đỉnh của hình chóp).
- <b>Các yếu tố cơ bản của hình chóp tứ giác đều $S.ABCD$:</b>
- Có $5$ đỉnh ($S, A, B, C, D$), $8$ cạnh ($4$ cạnh đáy bằng nhau tạo thành hình vuông và $4$ cạnh bên bằng nhau), $5$ mặt ($1$ mặt đáy hình vuông và $4$ mặt bên tam giác cân).
- <b>Đường cao ($h$):</b> Đoạn thẳng nối đỉnh $S$ với giao điểm $O$ của hai đường chéo hình vuông đáy $ABCD$; $SO \perp (ABCD)$. Độ dài $SO = h$ là <b>chiều cao</b> của hình chóp.
- <b>Trung đoạn ($d$):</b> Đường cao kẻ từ đỉnh $S$ của mỗi mặt bên (ví dụ $SH \perp BC$ với $H$ là trung điểm $BC$).
- <b>Mối liên hệ Pythagore quan trọng giữa $h$, $d$ và cạnh đáy $a$:</b> Trong tam giác vuông $SOH$ (vuông tại $O$) có $OH = \dfrac{a}{2}$, nên $d^2 = h^2 + \left(\dfrac{a}{2}\right)^2$.
! <b>Diện tích xung quanh ($S_{\text{xq}}$):</b> Bằng tích của nửa chu vi đáy với trung đoạn:
! $S_{\text{xq}} = p \cdot d = \dfrac{1}{2} \cdot (4a) \cdot d = 2a \cdot d$
- Trong đó $a$ là độ dài cạnh đáy hình vuông, $p = 2a$ là nửa chu vi đáy, $d$ là độ dài trung đoạn.
! <b>Diện tích toàn phần ($S_{\text{tp}}$):</b> $S_{\text{tp}} = S_{\text{xq}} + S_{\text{đáy}} = 2ad + a^2$.
! <b>Thể tích ($V$):</b> Bằng $\dfrac{1}{3}$ tích của diện tích đáy với chiều cao:
! $V = \dfrac{1}{3} \cdot S_{\text{đáy}} \cdot h = \dfrac{1}{3} a^2 h$
| Đại lượng | Công thức cho hình chóp tứ giác đều (cạnh đáy $a$) |
| Diện tích đáy | $S_{\text{đáy}} = a^2$ |
| Nửa chu vi đáy | $p = 2a$ |
| Diện tích xung quanh | $S_{\text{xq}} = p \cdot d = 2ad$ |
| Diện tích toàn phần | $S_{\text{tp}} = 2ad + a^2$ |
| Thể tích | $V = \dfrac{1}{3} a^2 h$ |
### 2. Ví dụ minh hoạ
?? Cho hình chóp tứ giác đều $S.ABCD$ có cạnh đáy $a = 8\ \text{cm}$ và trung đoạn $d = 10\ \text{cm}$. Tính diện tích xung quanh và diện tích toàn phần của hình chóp.
=> Nửa chu vi đáy: $p = 2a = 2 \cdot 8 = 16\ (\text{cm})$.
=> Diện tích xung quanh: $S_{\text{xq}} = p \cdot d = 16 \cdot 10 = 160\ (\text{cm}^2)$.
=> Diện tích đáy (hình vuông cạnh $8\ \text{cm}$): $S_{\text{đáy}} = 8^2 = 64\ (\text{cm}^2)$.
=> Diện tích toàn phần: $S_{\text{tp}} = S_{\text{xq}} + S_{\text{đáy}} = 160 + 64 = 224\ (\text{cm}^2)$.
?? Kim tự tháp Kheops (Ai Cập) có dạng hình chóp tứ giác đều với cạnh đáy khoảng $230\ \text{m}$ và chiều cao ban đầu khoảng $147\ \text{m}$. Tính thể tích của kim tự tháp này.
=> Diện tích đáy hình vuông: $S_{\text{đáy}} = 230^2 = 52\,900\ (\text{m}^2)$.
=> Thể tích kim tự tháp: $V = \dfrac{1}{3} \cdot 52\,900 \cdot 147 = 52\,900 \cdot 49 = 2\,592\,100\ (\text{m}^3)$.
?? Cho hình chóp tứ giác đều $S.ABCD$ có cạnh đáy $a = 6\ \text{cm}$ và chiều cao $SO = 4\ \text{cm}$. Tính độ dài trung đoạn $SH$ và diện tích xung quanh của hình chóp.
=> Gọi $H$ là trung điểm của cạnh đáy $BC$, $O$ là tâm hình vuông $ABCD$.
=> Khi đó $OH$ là đường trung bình của $\triangle ABC$ nên $OH = \dfrac{AB}{2} = \dfrac{6}{2} = 3\ (\text{cm})$ và $SO \perp OH$.
=> Áp dụng định lí Pythagore cho $\triangle SOH$ vuông tại $O$:
=> $SH^2 = SO^2 + OH^2 = 4^2 + 3^2 = 16 + 9 = 25 \Rightarrow SH = 5\ (\text{cm})$.
=> Diện tích xung quanh của hình chóp là: $S_{\text{xq}} = 2a \cdot SH = 2 \cdot 6 \cdot 5 = 60\ (\text{cm}^2)$.
?? Một hộp quà dạng hình chóp tứ giác đều có thể tích $400\ \text{cm}^3$ và chiều cao $12\ \text{cm}$. Tính độ dài cạnh đáy của hộp quà đó.
=> Từ $V = \dfrac{1}{3} a^2 h$, ta có: $a^2 = \dfrac{3V}{h} = \dfrac{3 \cdot 400}{12} = 100$.
=> Vì $a > 0$ nên $a = \sqrt{100} = 10\ (\text{cm})$.
=> Vậy cạnh đáy của hộp quà dài $10\ \text{cm}$.
### 3. Lỗi hay gặp
x Nhầm $OH = a$ thay vì $OH = \dfrac{a}{2}$ khi dùng Pythagore trong $\triangle SOH$ để liên hệ giữa $h$ và $d$.
x Tính diện tích toàn phần nhưng cộng $2$ lần diện tích đáy (nhầm với hình lăng trụ có $2$ đáy). Hình chóp chỉ có <b>1 mặt đáy</b>.
x Quên điều kiện đáy của hình chóp tứ giác đều phải là <b>hình vuông</b> (không phải hình chữ nhật hay hình thoi bất kì).
### 4. Mẹo nhớ
> Cả hai loại hình chóp đều (tam giác đều và tứ giác đều) dùng chung 2 công thức vàng: $S_{\text{xq}} = p \cdot d$ và $V = \dfrac{1}{3} S_{\text{đáy}} \cdot h$.
> Riêng hình chóp tứ giác đều: có tam giác vuông thần kì $\triangle SOH$ nối 3 đại lượng $h$, $\dfrac{a}{2}$ và $d$ ($d^2 = h^2 + (a/2)^2$).
`});
