(window.DETAIL_SRC = window.DETAIL_SRC || []).push({
  key: '6|Toán',
  order: 3,
  text: String.raw`
# Chương VIII. Những hình hình học cơ bản
## Bài 32. Điểm và đường thẳng
### 1. Lý thuyết trọng tâm
- <b>Điểm</b> là hình cơ bản, được biểu diễn bằng một dấu chấm nhỏ. Dùng chữ cái in hoa để đặt tên điểm: $A, B, C, \ldots$
- Hai điểm phân biệt là hai điểm không trùng nhau. Bất kì hình nào cũng là một tập hợp các điểm.
- <b>Đường thẳng</b> là hình cơ bản, không bị giới hạn về hai phía. Dùng chữ cái in thường để đặt tên: $a, b, d, m, \ldots$ hoặc dùng tên hai điểm thuộc nó: đường thẳng $AB$ (hay $BA$).
! Điểm $A$ thuộc đường thẳng $d$: kí hiệu $A \in d$. Điểm $B$ không thuộc đường thẳng $d$: kí hiệu $B \notin d$.
! Có một và chỉ một đường thẳng đi qua hai điểm phân biệt $A$ và $B$.
- <b>Ba điểm thẳng hàng</b>: ba điểm cùng thuộc một đường thẳng. Ba điểm không cùng thuộc bất kì đường thẳng nào gọi là <b>ba điểm không thẳng hàng</b>.
- <b>Vị trí tương đối của hai đường thẳng</b> phân biệt:
| Vị trí | Số điểm chung | Mô tả |
|---|---|---|
| Hai đường thẳng cắt nhau | Đúng 1 điểm chung (giao điểm) | Ví dụ: $a$ cắt $b$ tại $O$ |
| Hai đường thẳng song song | Không có điểm chung | Kí hiệu $a \parallel b$ |
| Hai đường thẳng trùng nhau | Có ít nhất hai điểm chung (vô số điểm chung) | Thực chất là một đường thẳng |
### 2. Ví dụ minh hoạ
?? Cho đường thẳng $d$, điểm $M$ nằm trên $d$, điểm $N$ nằm ngoài $d$. Viết kí hiệu thích hợp.
=> $M$ nằm trên $d$ nên $M \in d$.
=> $N$ nằm ngoài $d$ nên $N \notin d$.
?? Cho ba điểm $A, B, C$ cùng nằm trên một đường thẳng. Kể tên đường thẳng đó theo những cách khác nhau.
=> Đường thẳng đi qua hai trong ba điểm có thể gọi bằng hai điểm bất kì: $AB, BA, AC, CA, BC, CB$.
=> Vậy có 6 cách gọi tên nhưng chỉ là <b>một</b> đường thẳng.
?? Cho bốn điểm $A, B, C, D$ trong đó không có ba điểm nào thẳng hàng. Kẻ các đường thẳng đi qua từng cặp điểm. Có bao nhiêu đường thẳng?
=> Các đường thẳng: $AB, AC, AD, BC, BD, CD$.
=> Vậy có 6 đường thẳng.
=> Cách tổng quát: mỗi điểm nối với 3 điểm còn lại được 3 đường, 4 điểm được $4 \cdot 3 = 12$, nhưng mỗi đường được đếm 2 lần nên có $12 : 2 = 6$ đường thẳng.
?? Cho $n$ điểm ($n \ge 2$), không có ba điểm nào thẳng hàng. Biết kẻ được tất cả 45 đường thẳng đi qua từng cặp điểm. Tìm $n$.
=> Số đường thẳng là $\dfrac{n(n-1)}{2}$.
=> Ta có $\dfrac{n(n-1)}{2} = 45 \Rightarrow n(n-1) = 90 = 10 \cdot 9$.
=> Vậy $n = 10$.
### 3. Lỗi hay gặp
x Nghĩ rằng đường thẳng $AB$ chỉ là phần nằm giữa $A$ và $B$. Đúng: đường thẳng kéo dài mãi về hai phía, không bị giới hạn.
x Dùng chữ in hoa đặt tên đường thẳng (đường thẳng $D$) hoặc chữ in thường đặt tên điểm. Quy ước: điểm dùng chữ <b>in hoa</b>, đường thẳng dùng chữ <b>in thường</b>.
x Đếm số đường thẳng qua các cặp điểm mà quên chia 2 (đếm $AB$ và $BA$ là hai đường).
### 4. Mẹo nhớ
> "Hai điểm xác định một đường thẳng" – qua 2 điểm luôn kẻ được đúng 1 đường thẳng.
> $n$ điểm, không có 3 điểm nào thẳng hàng → số đường thẳng $= \dfrac{n(n-1)}{2}$.
## Bài 33. Điểm nằm giữa hai điểm. Tia
### 1. Lý thuyết trọng tâm
! Trong ba điểm thẳng hàng, có một và chỉ một điểm nằm giữa hai điểm còn lại.
- Nếu $M$ nằm giữa $A$ và $B$ thì: $A$ và $B$ nằm <b>khác phía</b> đối với $M$; $M$ và $B$ nằm <b>cùng phía</b> đối với $A$; $M$ và $A$ nằm cùng phía đối với $B$.
- <b>Tia</b>: Điểm $O$ nằm trên đường thẳng $xy$ chia đường thẳng thành hai phần. Mỗi phần cùng với điểm $O$ gọi là một <b>tia gốc $O$</b>.
! Tia $Ox$ gồm điểm $O$ và một phần đường thẳng bị chia ra bởi $O$. Khi đọc/viết tên tia, <b>phải đọc/viết gốc trước</b>.
- Tia $AB$: tia gốc $A$ đi qua điểm $B$. Tia $AB$ và tia $BA$ là hai tia <b>khác nhau</b>.
- <b>Hai tia đối nhau</b>: hai tia chung gốc và tạo thành một đường thẳng. Ví dụ: $Ox$ và $Oy$ đối nhau khi $O$ nằm trên đường thẳng $xy$.
- Nếu $O$ nằm giữa $A$ và $B$ thì hai tia $OA$ và $OB$ đối nhau.
- Nếu $A, B$ cùng phía đối với $O$ (trên một đường thẳng) thì tia $OA$ và tia $OB$ <b>trùng nhau</b>.
| Quan hệ | Điều kiện | Ví dụ |
|---|---|---|
| Hai tia đối nhau | Chung gốc, nằm về hai phía tạo thành 1 đường thẳng | $O$ nằm giữa $A, B$: $OA$, $OB$ đối nhau |
| Hai tia trùng nhau | Chung gốc, cùng một phía trên đường thẳng | $A, B$ cùng phía với $O$: $OA \equiv OB$ |
### 2. Ví dụ minh hoạ
?? Trên đường thẳng, lấy ba điểm theo thứ tự $A, B, C$. Điểm nào nằm giữa hai điểm còn lại? Hai điểm nào nằm cùng phía đối với $A$?
=> Theo thứ tự $A, B, C$ nên $B$ nằm giữa $A$ và $C$.
=> Đối với $A$, hai điểm $B$ và $C$ nằm cùng phía.
?? Cho điểm $O$ nằm trên đường thẳng $xy$, lấy $M$ thuộc tia $Ox$, $N$ thuộc tia $Oy$ ($M, N$ khác $O$). Kể tên các cặp tia đối nhau gốc $O$.
=> Tia $Ox$ trùng tia $OM$; tia $Oy$ trùng tia $ON$.
=> Các cặp tia đối nhau gốc $O$: $Ox$ và $Oy$; $OM$ và $ON$; $Ox$ và $ON$; $OM$ và $Oy$.
?? Trên đường thẳng $d$ lấy ba điểm $A, B, C$ theo thứ tự đó. Hỏi có bao nhiêu tia (phân biệt) có gốc là một trong ba điểm và đi qua một trong hai điểm còn lại?
=> Gốc $A$: tia $AB$ và tia $AC$ trùng nhau → 1 tia.
=> Gốc $B$: tia $BA$ và tia $BC$ đối nhau → 2 tia.
=> Gốc $C$: tia $CA$ và tia $CB$ trùng nhau → 1 tia.
=> Vậy có $1 + 2 + 1 = 4$ tia phân biệt: $AB, BA, BC, CA$.
### 3. Lỗi hay gặp
x Viết tia $BA$ khi muốn nói tia gốc $A$ đi qua $B$. Đúng: tia gốc $A$ qua $B$ là tia $AB$ (gốc viết trước).
x Cho rằng hai tia chung gốc luôn đối nhau. Đúng: chúng phải tạo thành một đường thẳng mới là đối nhau.
x Coi tia $AB$ và tia $AC$ (với $B$ nằm giữa $A$, $C$) là hai tia khác nhau. Thực ra chúng trùng nhau.
### 4. Mẹo nhớ
> Tia giống "tia sáng đèn pin": có điểm bắt đầu (gốc) và chạy mãi về một phía. Gốc luôn đứng đầu tên.
> Điểm nằm giữa = "ranh giới" làm hai điểm kia ở <b>khác phía</b>.
## Bài 34. Đoạn thẳng. Độ dài đoạn thẳng
### 1. Lý thuyết trọng tâm
! Đoạn thẳng $AB$ là hình gồm hai điểm $A$, $B$ và tất cả các điểm nằm giữa $A$ và $B$.
- Hai điểm $A, B$ gọi là hai <b>đầu mút</b> (hai mút) của đoạn thẳng $AB$. Đoạn thẳng $AB$ còn gọi là đoạn thẳng $BA$.
- Mỗi đoạn thẳng có một <b>độ dài</b>. Độ dài là một số dương. Độ dài đoạn thẳng $AB$ còn gọi là <b>khoảng cách</b> giữa hai điểm $A$ và $B$, kí hiệu $AB$.
- Khi $A$ trùng $B$, ta nói khoảng cách giữa chúng bằng $0$.
- So sánh hai đoạn thẳng là so sánh độ dài: $AB = CD$, $AB > CD$ hoặc $AB < CD$.
- Dụng cụ đo: thước có chia khoảng (đơn vị thường dùng: mm, cm, dm, m).
! Nếu điểm $M$ nằm giữa hai điểm $A$ và $B$ thì $AM + MB = AB$.
| So sánh đoạn thẳng, tia, đường thẳng | Giới hạn |
|---|---|
| Đường thẳng $AB$ | Không giới hạn cả hai phía |
| Tia $AB$ | Giới hạn ở gốc $A$, kéo dài về phía $B$ |
| Đoạn thẳng $AB$ | Giới hạn bởi hai đầu mút $A$ và $B$ |
### 2. Ví dụ minh hoạ
?? Cho đoạn thẳng $AB = 5$ cm và $CD = 4$ cm. So sánh hai đoạn thẳng.
=> Vì $5 > 4$ nên $AB > CD$ (đoạn $AB$ dài hơn đoạn $CD$).
?? Điểm $M$ nằm giữa $A$ và $B$, biết $AM = 3$ cm, $AB = 8$ cm. Tính $MB$.
=> Vì $M$ nằm giữa $A$ và $B$ nên $AM + MB = AB$.
=> $3 + MB = 8 \Rightarrow MB = 8 - 3 = 5$ (cm).
?? Trên tia $Ox$ lấy hai điểm $A, B$ sao cho $OA = 2$ cm, $OB = 6$ cm. Tính $AB$.
=> $A$ và $B$ cùng thuộc tia $Ox$, mà $OA < OB$ ($2 < 6$) nên $A$ nằm giữa $O$ và $B$.
=> Do đó $OA + AB = OB \Rightarrow 2 + AB = 6 \Rightarrow AB = 4$ (cm).
?? Cho ba điểm $A, B, C$ thẳng hàng với $AB = 4$ cm, $BC = 7$ cm, $AC = 3$ cm. Điểm nào nằm giữa hai điểm còn lại?
=> Ta thấy $AB + AC = 4 + 3 = 7 = BC$.
=> Vậy điểm $A$ nằm giữa hai điểm $B$ và $C$.
### 3. Lỗi hay gặp
x Viết $AM + MB = AB$ khi chưa khẳng định $M$ nằm giữa $A$ và $B$. Phải lập luận vị trí điểm trước.
x Quên ghi đơn vị độ dài trong kết quả.
x Đặt thước sai: không đặt vạch số 0 trùng với một đầu mút khi đo.
### 4. Mẹo nhớ
> "Giữa thì cộng": điểm nằm giữa → hai đoạn nhỏ cộng lại bằng đoạn lớn.
> Trên cùng một tia gốc $O$: điểm nào gần $O$ hơn (khoảng cách nhỏ hơn) thì nằm giữa.
## Bài 35. Trung điểm của đoạn thẳng
### 1. Lý thuyết trọng tâm
! Trung điểm $I$ của đoạn thẳng $AB$ là điểm nằm giữa $A$, $B$ và cách đều $A$, $B$ ($IA = IB$).
- Trung điểm của đoạn thẳng còn gọi là <b>điểm chính giữa</b> của đoạn thẳng đó.
! Nếu $I$ là trung điểm của $AB$ thì $IA = IB = \dfrac{AB}{2}$.
- Mỗi đoạn thẳng có <b>đúng một</b> trung điểm.
- Để $I$ là trung điểm của $AB$ cần <b>đủ hai điều kiện</b>: (1) $I$ nằm giữa $A$ và $B$; (2) $IA = IB$. Có thể thay bằng: $I$ thuộc đoạn $AB$ và $IA = \dfrac{AB}{2}$.
- Cách xác định trung điểm: dùng thước đo độ dài rồi lấy một nửa; gấp giấy sao cho $A$ trùng $B$; dùng sợi dây gập đôi.
### 2. Ví dụ minh hoạ
?? Cho $I$ là trung điểm của đoạn $AB$ với $AB = 10$ cm. Tính $IA$, $IB$.
=> $I$ là trung điểm của $AB$ nên $IA = IB = \dfrac{AB}{2} = \dfrac{10}{2} = 5$ (cm).
?? $M$ là trung điểm của đoạn $CD$, biết $MC = 3{,}5$ cm. Tính $CD$.
=> Vì $M$ là trung điểm nên $MD = MC = 3{,}5$ cm.
=> $CD = MC + MD = 3{,}5 + 3{,}5 = 7$ (cm).
?? Trên tia $Ox$ lấy $A, B$ sao cho $OA = 3$ cm, $OB = 6$ cm. Điểm $A$ có là trung điểm của $OB$ không?
=> $A, B$ cùng thuộc tia $Ox$ và $OA < OB$ nên $A$ nằm giữa $O$ và $B$.
=> $OA + AB = OB \Rightarrow AB = 6 - 3 = 3$ (cm).
=> Ta có $A$ nằm giữa $O, B$ và $OA = AB = 3$ cm nên $A$ là trung điểm của $OB$.
?? Cho đoạn thẳng $AB = 8$ cm, $C$ là trung điểm của $AB$, $D$ là trung điểm của $AC$. Tính $DB$.
=> $C$ là trung điểm $AB$ nên $AC = CB = 8 : 2 = 4$ (cm).
=> $D$ là trung điểm $AC$ nên $AD = DC = 4 : 2 = 2$ (cm).
=> $C$ nằm giữa $D$ và $B$ nên $DB = DC + CB = 2 + 4 = 6$ (cm).
### 3. Lỗi hay gặp
x Chỉ kiểm tra $IA = IB$ rồi kết luận $I$ là trung điểm. Điểm $I$ cách đều $A, B$ nhưng không nằm trên đoạn $AB$ thì không phải trung điểm.
x Chỉ kiểm tra $I$ nằm giữa $A, B$ mà quên điều kiện $IA = IB$.
### 4. Mẹo nhớ
> Trung điểm = "<b>giữa</b> + <b>đều</b>": nằm giữa và cách đều hai đầu.
> Biết nửa → nhân 2 ra cả đoạn; biết cả đoạn → chia 2 ra nửa.
## Bài 36. Góc
### 1. Lý thuyết trọng tâm
! Góc là hình gồm hai tia chung gốc. Gốc chung là <b>đỉnh</b> của góc, hai tia là hai <b>cạnh</b> của góc.
- Góc có đỉnh $O$, hai cạnh $Ox$, $Oy$ gọi là góc $xOy$ (hoặc $yOx$), kí hiệu $\widehat{xOy}$. Có thể gọi tắt là góc $O$, kí hiệu $\widehat{O}$ (khi không gây nhầm lẫn).
- Nếu $A \in Ox$, $B \in Oy$ thì góc $xOy$ còn gọi là góc $AOB$, kí hiệu $\widehat{AOB}$. <b>Chữ cái chỉ đỉnh luôn viết ở giữa.</b>
- <b>Góc bẹt</b>: góc có hai cạnh là hai tia đối nhau.
- <b>Điểm nằm trong góc</b>: Cho góc $xOy$ (không phải góc bẹt), điểm $M$ nằm trong góc $xOy$ nếu $M$ nằm bên trong phần giới hạn bởi hai cạnh. Khi đó tia $OM$ nằm giữa hai tia $Ox$, $Oy$. Cụ thể: nếu $A \in Ox$, $B \in Oy$ và $M$ nằm giữa $A$, $B$ ($M$ khác $A, B$) thì $M$ nằm trong góc $xOy$.
- Số góc tạo bởi $n$ tia chung gốc (phân biệt): $\dfrac{n(n-1)}{2}$.
### 2. Ví dụ minh hoạ
?? Cho góc có đỉnh $M$, hai cạnh $MA$ và $MB$. Đọc tên và viết kí hiệu góc.
=> Góc $AMB$ (hoặc $BMA$), kí hiệu $\widehat{AMB}$ hoặc $\widehat{BMA}$; có thể viết $\widehat{M}$.
=> Đỉnh: $M$; các cạnh: $MA$, $MB$.
?? Cho tam giác $ABC$. Kể tên các góc có đỉnh là $A$, $B$, $C$ với cạnh là các tia đi qua đỉnh còn lại.
=> Đỉnh $A$: $\widehat{BAC}$; đỉnh $B$: $\widehat{ABC}$; đỉnh $C$: $\widehat{ACB}$.
?? Vẽ bốn tia chung gốc $O$ là $Oa, Ob, Oc, Od$ (không có hai tia nào trùng nhau hay đối nhau). Có bao nhiêu góc đỉnh $O$ (không kể góc bẹt)?
=> Mỗi góc được tạo bởi 2 tia: $\widehat{aOb}, \widehat{aOc}, \widehat{aOd}, \widehat{bOc}, \widehat{bOd}, \widehat{cOd}$.
=> Vậy có $\dfrac{4 \cdot 3}{2} = 6$ góc.
?? Cho góc $xOy$, lấy $A$ thuộc $Ox$, $B$ thuộc $Oy$ ($A, B$ khác $O$), $M$ là trung điểm $AB$. Điểm $M$ có nằm trong góc $xOy$ không?
=> $M$ là trung điểm của $AB$ nên $M$ nằm giữa $A$ và $B$, khác $A$ và $B$.
=> Theo nhận xét, $M$ nằm trong góc $xOy$.
### 3. Lỗi hay gặp
x Viết tên góc mà chữ chỉ đỉnh không ở giữa, ví dụ viết $\widehat{OAB}$ khi đỉnh là $O$. Đúng: $\widehat{AOB}$.
x Gọi tắt $\widehat{O}$ khi tại $O$ có nhiều góc, gây nhầm lẫn.
### 4. Mẹo nhớ
> "Đỉnh đứng giữa" – tên góc có 3 chữ thì chữ giữa luôn là đỉnh.
> Góc bẹt = hai cạnh "thẳng hàng" tạo thành một đường thẳng.
## Bài 37. Số đo góc
### 1. Lý thuyết trọng tâm
- Dụng cụ đo góc: <b>thước đo góc</b> (hình nửa hình tròn, chia độ từ $0^\circ$ đến $180^\circ$). Đơn vị đo góc là <b>độ</b>, kí hiệu $^\circ$.
- Cách đo góc $xOy$: đặt tâm thước trùng đỉnh $O$, một cạnh (ví dụ $Ox$) đi qua vạch $0^\circ$; cạnh $Oy$ đi qua vạch nào thì đó là số đo góc.
! Mỗi góc có một số đo. Số đo của góc bẹt là $180^\circ$. Số đo của mỗi góc (không phải góc bẹt) không vượt quá $180^\circ$.
- Kí hiệu số đo góc $xOy$ là $\widehat{xOy}$; ví dụ $\widehat{xOy} = 60^\circ$. Hai góc bằng nhau nếu số đo bằng nhau.
- Phân loại góc:
| Loại góc | Số đo |
|---|---|
| Góc nhọn | $0^\circ < \alpha < 90^\circ$ |
| Góc vuông | $\alpha = 90^\circ$ |
| Góc tù | $90^\circ < \alpha < 180^\circ$ |
| Góc bẹt | $\alpha = 180^\circ$ |
- Góc vuông có thể kiểm tra bằng ê ke.
### 2. Ví dụ minh hoạ
?? Phân loại các góc: $\widehat{A} = 45^\circ$, $\widehat{B} = 90^\circ$, $\widehat{C} = 120^\circ$, $\widehat{D} = 180^\circ$.
=> $\widehat{A} = 45^\circ < 90^\circ$: góc nhọn.
=> $\widehat{B} = 90^\circ$: góc vuông.
=> $\widehat{C}$: $90^\circ < 120^\circ < 180^\circ$: góc tù.
=> $\widehat{D} = 180^\circ$: góc bẹt.
?? Khi đo góc $xOy$, bạn An đặt tâm thước trùng $O$, cạnh $Ox$ đi qua vạch $0^\circ$ và thấy cạnh $Oy$ đi qua vạch $70^\circ$. Số đo góc là bao nhiêu? Đó là góc gì?
=> $\widehat{xOy} = 70^\circ$.
=> Vì $0^\circ < 70^\circ < 90^\circ$ nên đó là góc nhọn.
?? Lúc 3 giờ đúng và lúc 6 giờ đúng, kim giờ và kim phút của đồng hồ tạo thành góc bao nhiêu độ?
=> Mặt đồng hồ chia 12 phần đều nhau, mỗi phần ứng với $360^\circ : 12 = 30^\circ$.
=> Lúc 3 giờ: kim phút chỉ số 12, kim giờ chỉ số 3, cách nhau 3 phần → $3 \cdot 30^\circ = 90^\circ$ (góc vuông).
=> Lúc 6 giờ: cách nhau 6 phần → $6 \cdot 30^\circ = 180^\circ$ (góc bẹt).
?? Sắp xếp các góc sau theo thứ tự tăng dần: góc vuông, góc $\widehat{mOn} = 150^\circ$, góc $\widehat{pOq} = 30^\circ$, góc bẹt.
=> Góc vuông $= 90^\circ$, góc bẹt $= 180^\circ$.
=> Thứ tự tăng dần: $\widehat{pOq}\ (30^\circ)$, góc vuông $(90^\circ)$, $\widehat{mOn}\ (150^\circ)$, góc bẹt $(180^\circ)$.
### 3. Lỗi hay gặp
x Đọc nhầm vòng số trên thước (vòng trong và vòng ngoài), ví dụ góc nhọn $40^\circ$ lại đọc thành $140^\circ$. Hãy đọc trên vòng số có vạch $0^\circ$ trùng với cạnh thứ nhất.
x Không đặt tâm thước trùng đỉnh góc dẫn đến đo sai.
x Coi góc $90^\circ$ là góc nhọn hoặc góc tù. Góc $90^\circ$ là góc vuông.
### 4. Mẹo nhớ
> Nhìn sơ qua: góc "hẹp hơn góc vuông" → nhọn; "rộng hơn góc vuông" → tù. Dùng điều này để kiểm tra đọc thước đúng vòng số.
> Nhọn – Vuông – Tù – Bẹt: $< 90^\circ$, $= 90^\circ$, từ $90^\circ$ đến $180^\circ$, $= 180^\circ$.
# Chương IX. Dữ liệu và xác suất thực nghiệm
## Bài 38. Dữ liệu và thu thập dữ liệu
### 1. Lý thuyết trọng tâm
- <b>Dữ liệu</b> là các thông tin thu thập được như số, chữ, hình ảnh, kí hiệu… Dữ liệu dưới dạng số gọi là <b>số liệu</b>.
- Phân loại dữ liệu:
| Loại dữ liệu | Đặc điểm | Ví dụ |
|---|---|---|
| Dữ liệu là số (số liệu) | Biểu diễn bằng số | Chiều cao (cm), điểm kiểm tra, số anh chị em |
| Dữ liệu không phải là số | Biểu diễn bằng chữ, hình ảnh… | Màu sắc yêu thích, tên môn thể thao, nơi sinh |
! Để có dữ liệu ta cần <b>thu thập</b>. Các cách thu thập: quan sát, làm thí nghiệm, lập phiếu hỏi (điều tra), phỏng vấn, tìm từ nguồn có sẵn (sách báo, Internet…).
- Dữ liệu thu được cần được kiểm tra tính <b>hợp lí</b>: dữ liệu phải đúng định dạng, nằm trong phạm vi cho phép, phù hợp với thực tế.
- Ví dụ dữ liệu không hợp lí: điểm kiểm tra $12$ (thang 10), chiều cao học sinh lớp 6 là $300$ cm, tuổi là $-5$.
### 2. Ví dụ minh hoạ
?? Trong các dữ liệu sau, dữ liệu nào là số liệu: tên các loại quả (cam, xoài, chuối); số học sinh mỗi lớp (35, 40, 38); màu áo đồng phục.
=> Số học sinh mỗi lớp (35, 40, 38) là số liệu.
=> Tên các loại quả và màu áo đồng phục là dữ liệu không phải số.
?? Để biết các bạn trong lớp thích môn thể thao nào nhất, em nên dùng cách thu thập dữ liệu nào?
=> Có thể lập phiếu hỏi (ghi các môn: bóng đá, cầu lông, bơi, bóng rổ… để các bạn đánh dấu) hoặc phỏng vấn trực tiếp từng bạn.
=> Không thể dùng cách làm thí nghiệm vì đây là ý kiến, sở thích cá nhân.
?? Bạn Mai ghi lại cân nặng (kg) của 6 bạn trong tổ: 32; 35; 30; 330; 34; 31. Dữ liệu nào không hợp lí? Vì sao?
=> Cân nặng học sinh lớp 6 thường khoảng 25 kg đến 50 kg.
=> Giá trị 330 kg không hợp lí (có thể do ghi nhầm, ví dụ đúng là 33 kg).
?? Lớp 6A ghi lại năm sinh của học sinh: 2014; 2014; 2013; 2014; 2041; 2014. Dữ liệu nào không hợp lí?
=> Học sinh lớp 6 thường sinh cùng năm hoặc chênh lệch ít năm.
=> Năm 2041 không hợp lí (chưa tới năm đó), có thể ghi nhầm từ 2014.
### 3. Lỗi hay gặp
x Cho rằng mọi dữ liệu đều là số. Thực tế dữ liệu có thể là chữ, hình ảnh, kí hiệu.
x Không kiểm tra tính hợp lí của dữ liệu trước khi xử lí, dẫn đến kết luận sai.
### 4. Mẹo nhớ
> Số liệu = dữ liệu "đếm, đo được bằng số". Còn lại là dữ liệu không phải số.
> Kiểm tra hợp lí: hỏi "Có thể xảy ra trong thực tế không? Có đúng phạm vi không?"
## Bài 39. Bảng thống kê và biểu đồ tranh
### 1. Lý thuyết trọng tâm
- <b>Bảng thống kê</b> là cách trình bày dữ liệu chi tiết dưới dạng bảng gồm các hàng và cột, thể hiện danh sách các đối tượng và số liệu tương ứng.
- Cách lập bảng thống kê: xác định đối tượng (dòng/cột thứ nhất) và tiêu chí thống kê (số lượng tương ứng); đếm và ghi số liệu.
- Ví dụ bảng thống kê môn thể thao yêu thích của lớp 6A:
| Môn thể thao | Bóng đá | Cầu lông | Bơi lội | Đá cầu |
|---|---|---|---|---|
| Số học sinh | 12 | 8 | 10 | 6 |
! <b>Biểu đồ tranh</b> dùng biểu tượng hoặc hình ảnh để biểu diễn dữ liệu. Mỗi biểu tượng đại diện cho một số lượng đối tượng nhất định (ghi ở dòng chú thích).
- Cấu tạo biểu đồ tranh: tên biểu đồ; cột/dòng tên đối tượng; các biểu tượng; chú thích: "Mỗi [biểu tượng] = $k$ đối tượng".
- Có thể dùng một phần biểu tượng (ví dụ nửa biểu tượng) để biểu diễn số lượng nhỏ hơn $k$.
- Ví dụ biểu đồ tranh (mô tả bằng bảng), chú thích: mỗi ★ = 2 học sinh:
| Môn thể thao | Biểu tượng | Số học sinh |
|---|---|---|
| Bóng đá | ★★★★★★ | 12 |
| Cầu lông | ★★★★ | 8 |
| Bơi lội | ★★★★★ | 10 |
| Đá cầu | ★★★ | 6 |
### 2. Ví dụ minh hoạ
?? Từ bảng thống kê môn thể thao yêu thích của lớp 6A ở trên: Môn nào được yêu thích nhất? Lớp 6A có bao nhiêu học sinh (mỗi bạn chọn đúng 1 môn)?
=> Bóng đá có nhiều học sinh chọn nhất (12 bạn) nên được yêu thích nhất.
=> Tổng số học sinh: $12 + 8 + 10 + 6 = 36$ (học sinh).
?? Một biểu đồ tranh có chú thích mỗi 🍎 = 5 kg táo. Cửa hàng bán được ngày thứ Hai 4 biểu tượng, thứ Ba 3 biểu tượng và nửa biểu tượng. Tính số táo bán mỗi ngày.
=> Thứ Hai: $4 \cdot 5 = 20$ (kg).
=> Thứ Ba: $3 \cdot 5 + \dfrac{5}{2} = 15 + 2{,}5 = 17{,}5$ (kg).
?? Kết quả điều tra loại quả yêu thích: Cam, Xoài, Cam, Chuối, Xoài, Cam, Ổi, Cam, Xoài, Chuối. Lập bảng thống kê.
=> Đếm: Cam 4; Xoài 3; Chuối 2; Ổi 1. Tổng $4 + 3 + 2 + 1 = 10$ (khớp với 10 dữ liệu).
=> Bảng: Loại quả – Cam, Xoài, Chuối, Ổi; Số bạn – 4, 3, 2, 1.
?? Số sách quyên góp của các lớp: 6A: 40 quyển, 6B: 30 quyển, 6C: 45 quyển. Vẽ biểu đồ tranh với mỗi 📘 = 10 quyển (mô tả số biểu tượng).
=> 6A: $40 : 10 = 4$ biểu tượng.
=> 6B: $30 : 10 = 3$ biểu tượng.
=> 6C: $45 : 10 = 4{,}5$ → 4 biểu tượng và nửa biểu tượng.
### 3. Lỗi hay gặp
x Đếm số biểu tượng rồi lấy luôn làm kết quả mà quên nhân với giá trị mỗi biểu tượng ở chú thích.
x Lập bảng thống kê nhưng tổng số liệu không khớp với tổng số đối tượng điều tra (đếm sót hoặc đếm trùng).
### 4. Mẹo nhớ
> Đọc biểu đồ tranh: <b>số biểu tượng × giá trị một biểu tượng</b>. Luôn đọc chú thích trước!
> Đếm dữ liệu bằng cách gạch từng dữ liệu đã đếm (hoặc ghi vạch theo nhóm 5) để không sót.
## Bài 40. Biểu đồ cột
### 1. Lý thuyết trọng tâm
! <b>Biểu đồ cột</b> biểu diễn dữ liệu bằng các cột hình chữ nhật đặt đứng (hoặc nằm ngang); chiều cao (độ dài) mỗi cột tương ứng với số liệu của đối tượng.
- Cấu tạo biểu đồ cột: tên biểu đồ; trục ngang ghi tên các đối tượng; trục đứng ghi số liệu (có chia khoảng đều, bắt đầu từ 0); các cột có chiều rộng bằng nhau, cách đều nhau.
- Các bước vẽ biểu đồ cột:
- Bước 1: Vẽ hai trục vuông góc: trục ngang ghi tên đối tượng, trục đứng ghi số liệu theo tỉ lệ thích hợp (có đơn vị).
- Bước 2: Tại mỗi đối tượng trên trục ngang, vẽ một cột có chiều cao bằng số liệu tương ứng.
- Bước 3: Đặt tên biểu đồ, ghi chú giải các trục, có thể ghi số liệu trên đầu mỗi cột.
- Biểu đồ cột giúp <b>so sánh nhanh</b> số liệu: cột cao nhất ứng với số liệu lớn nhất.
### 2. Ví dụ minh hoạ
?? Biểu đồ cột về số học sinh đạt điểm 10 môn Toán của các lớp có chiều cao các cột: 6A – 8; 6B – 12; 6C – 5; 6D – 10. Lớp nào nhiều điểm 10 nhất, ít nhất?
=> Cột 6B cao nhất (12) → 6B nhiều điểm 10 nhất.
=> Cột 6C thấp nhất (5) → 6C ít điểm 10 nhất.
?? Với dữ liệu ví dụ trên, lớp 6D hơn lớp 6A bao nhiêu điểm 10? Cả khối có bao nhiêu điểm 10?
=> 6D hơn 6A: $10 - 8 = 2$ (điểm 10).
=> Cả khối: $8 + 12 + 5 + 10 = 35$ (điểm 10).
?? Nhiệt độ trung bình (°C) các tháng ở một địa phương: tháng 1: 17; tháng 4: 24; tháng 7: 29; tháng 10: 25. Mô tả cách vẽ biểu đồ cột.
=> Trục ngang ghi: Tháng 1, Tháng 4, Tháng 7, Tháng 10.
=> Trục đứng ghi nhiệt độ (°C), chia mỗi vạch 5 °C: 0, 5, 10, 15, 20, 25, 30.
=> Vẽ 4 cột rộng bằng nhau, cao lần lượt 17, 24, 29, 25; đặt tên: "Nhiệt độ trung bình một số tháng".
=> Nhận xét: tháng 7 nóng nhất, tháng 1 lạnh nhất; chênh lệch $29 - 17 = 12$ °C.
?? Biểu đồ cột cho số cây trồng được của tổ 1, 2, 3 lần lượt là 15, 20, 25 cây. Tổ 3 trồng được bao nhiêu phần trăm tổng số cây?
=> Tổng số cây: $15 + 20 + 25 = 60$ (cây).
=> Tỉ số phần trăm của tổ 3: $\dfrac{25}{60} \cdot 100\% \approx 41{,}7\%$.
### 3. Lỗi hay gặp
x Chia khoảng trên trục đứng không đều, hoặc không bắt đầu từ 0, làm biểu đồ sai lệch.
x Vẽ các cột có độ rộng khác nhau, hoặc quên ghi tên biểu đồ, tên trục, đơn vị.
### 4. Mẹo nhớ
> "Cột cao – số lớn": nhìn chiều cao cột để so sánh nhanh.
> Vẽ biểu đồ cột nhớ đủ 3 "T": <b>T</b>rục (chia đều từ 0), <b>T</b>ên (biểu đồ, trục), <b>T</b>hước (cột rộng bằng nhau).
## Bài 41. Biểu đồ cột kép
### 1. Lý thuyết trọng tâm
! <b>Biểu đồ cột kép</b> dùng để so sánh từng cặp số liệu của <b>hai bộ dữ liệu</b> cùng loại. Mỗi đối tượng trên trục ngang có hai cột đặt cạnh nhau.
- Hai cột của cùng một đối tượng được tô màu (hoặc kiểu) khác nhau; có <b>chú giải</b> cho biết mỗi màu ứng với bộ dữ liệu nào.
- Các bước vẽ biểu đồ cột kép:
- Bước 1: Vẽ trục ngang (tên đối tượng) và trục đứng (số liệu, chia khoảng đều từ 0).
- Bước 2: Tại mỗi đối tượng vẽ hai cột sát nhau với hai màu khác nhau, chiều cao bằng số liệu của từng bộ dữ liệu.
- Bước 3: Ghi chú giải màu, tên biểu đồ, tên trục, số liệu trên đầu cột (nếu cần).
- Ví dụ dữ liệu cho biểu đồ cột kép về số học sinh nam, nữ các lớp:
| Lớp | 6A | 6B | 6C |
|---|---|---|---|
| Nam | 20 | 18 | 22 |
| Nữ | 18 | 22 | 17 |
### 2. Ví dụ minh hoạ
?? Dựa vào bảng nam, nữ ở trên: lớp nào số nam nhiều hơn số nữ?
=> 6A: $20 > 18$ → nam nhiều hơn.
=> 6B: $18 < 22$ → nữ nhiều hơn.
=> 6C: $22 > 17$ → nam nhiều hơn.
=> Vậy lớp 6A và 6C có số nam nhiều hơn số nữ.
?? Lớp nào đông nhất? Toàn khối có bao nhiêu học sinh?
=> Sĩ số: 6A: $20 + 18 = 38$; 6B: $18 + 22 = 40$; 6C: $22 + 17 = 39$.
=> Lớp 6B đông nhất (40 học sinh). Toàn khối: $38 + 40 + 39 = 117$ (học sinh).
?? Biểu đồ cột kép điểm trung bình môn Toán và Ngữ văn của bạn Nam qua 3 năm: Lớp 3: Toán 8, Văn 7; Lớp 4: Toán 8,5, Văn 8; Lớp 5: Toán 9, Văn 8,5. Nhận xét kết quả học tập của Nam.
=> Điểm cả hai môn đều tăng dần qua các năm.
=> Năm nào Toán cũng cao hơn Văn, chênh lệch lần lượt $1$; $0{,}5$; $0{,}5$ điểm.
=> Môn Văn tăng nhiều hơn: từ 7 lên 8,5 (tăng 1,5 điểm); Toán từ 8 lên 9 (tăng 1 điểm).
?? Mô tả cách vẽ biểu đồ cột kép cho dữ liệu sản lượng lúa (tấn) của hai xã: năm 2022: xã A 50, xã B 45; năm 2023: xã A 55, xã B 60.
=> Trục ngang: Năm 2022, Năm 2023. Trục đứng: sản lượng (tấn), mỗi vạch 10 tấn từ 0 đến 60.
=> Mỗi năm vẽ hai cột sát nhau: màu xanh cho xã A, màu cam cho xã B, có chú giải màu.
=> Nhận xét: năm 2022 xã A cao hơn, năm 2023 xã B vượt lên; xã B tăng $60 - 45 = 15$ tấn.
### 3. Lỗi hay gặp
x Không ghi chú giải nên người đọc không biết cột nào thuộc bộ dữ liệu nào.
x Đổi thứ tự màu giữa các nhóm cột (nhóm này xanh trước, nhóm kia cam trước) gây nhầm lẫn.
### 4. Mẹo nhớ
> Cột kép = "hai biểu đồ cột ghép lại" để so sánh <b>từng cặp</b>. Luôn đọc chú giải màu trước.
## Bài 42. Kết quả có thể và sự kiện trong trò chơi, thí nghiệm
### 1. Lý thuyết trọng tâm
- Khi thực hiện một trò chơi hay thí nghiệm (tung đồng xu, gieo xúc xắc, lấy bóng trong hộp…), ta có thể liệt kê trước các <b>kết quả có thể</b> xảy ra nhưng không biết trước chắc chắn kết quả nào sẽ xảy ra.
! Tập hợp các kết quả có thể xảy ra của trò chơi/thí nghiệm là căn cứ để xét sự kiện.
| Thí nghiệm | Các kết quả có thể | Số kết quả |
|---|---|---|
| Tung 1 đồng xu | Mặt sấp (S), mặt ngửa (N) | 2 |
| Gieo 1 xúc xắc 6 mặt | Xuất hiện mặt 1, 2, 3, 4, 5, 6 chấm | 6 |
| Lấy 1 bóng từ hộp có bóng xanh, đỏ, vàng | Xanh, đỏ, vàng | 3 |
- <b>Sự kiện</b>: khi thực hiện trò chơi/thí nghiệm, một sự kiện có thể xảy ra hoặc không xảy ra.
- Phân loại sự kiện:
| Loại sự kiện | Ý nghĩa | Ví dụ (gieo xúc xắc) |
|---|---|---|
| Chắc chắn | Luôn xảy ra | "Số chấm nhỏ hơn 7" |
| Không thể | Không bao giờ xảy ra | "Số chấm bằng 8" |
| Có thể | Có thể xảy ra, có thể không | "Số chấm là số chẵn" |
### 2. Ví dụ minh hoạ
?? Tung hai đồng xu cùng lúc. Liệt kê các kết quả có thể.
=> Mỗi đồng xu có 2 khả năng S hoặc N.
=> Các kết quả: (S, S); (S, N); (N, S); (N, N). Có 4 kết quả có thể.
?? Gieo một xúc xắc. Các sự kiện sau là chắc chắn, không thể hay có thể: A: "Số chấm là số nguyên tố"; B: "Số chấm lớn hơn 0"; C: "Số chấm chia hết cho 7".
=> A: các số nguyên tố trong 1–6 là 2, 3, 5, nên A có thể xảy ra hoặc không → sự kiện <b>có thể</b>.
=> B: mọi mặt đều có số chấm lớn hơn 0 → sự kiện <b>chắc chắn</b>.
=> C: không mặt nào có số chấm chia hết cho 7 → sự kiện <b>không thể</b>.
?? Một hộp có 1 bóng xanh, 1 bóng đỏ, 1 bóng vàng. Lấy ra đồng thời 2 bóng. Liệt kê các kết quả có thể và cho biết sự kiện "Có ít nhất một bóng đỏ" xảy ra với những kết quả nào.
=> Các kết quả có thể: (xanh, đỏ); (xanh, vàng); (đỏ, vàng). Có 3 kết quả.
=> Sự kiện "Có ít nhất một bóng đỏ" xảy ra với các kết quả (xanh, đỏ) và (đỏ, vàng).
?? Gieo một xúc xắc rồi tung một đồng xu. Có bao nhiêu kết quả có thể?
=> Xúc xắc có 6 kết quả, đồng xu có 2 kết quả.
=> Mỗi mặt xúc xắc ghép với S hoặc N: (1, S), (1, N), …, (6, S), (6, N).
=> Số kết quả: $6 \cdot 2 = 12$.
### 3. Lỗi hay gặp
x Khi tung hai đồng xu, coi (S, N) và (N, S) là một kết quả nên chỉ liệt kê 3 kết quả. Thực tế hai đồng xu khác nhau nên có 4 kết quả.
x Nhầm sự kiện "có thể" với "chắc chắn" chỉ vì nó hay xảy ra.
### 4. Mẹo nhớ
> Chắc chắn: <b>mọi</b> kết quả đều thỏa; Không thể: <b>không</b> kết quả nào thỏa; Có thể: <b>một số</b> kết quả thỏa.
> Liệt kê kết quả theo thứ tự (như bảng hoặc sơ đồ cây) để không sót.
## Bài 43. Xác suất thực nghiệm
### 1. Lý thuyết trọng tâm
- Khả năng xảy ra của một sự kiện được thể hiện bằng một số từ $0$ đến $1$: sự kiện không thể có khả năng $0$; sự kiện chắc chắn có khả năng $1$.
! Thực hiện lặp đi lặp lại một hoạt động $n$ lần. Gọi $n(A)$ là số lần sự kiện $A$ xảy ra. Xác suất thực nghiệm của sự kiện $A$ là: $\dfrac{n(A)}{n} = \dfrac{\text{Số lần sự kiện } A \text{ xảy ra}}{\text{Tổng số lần thực hiện hoạt động}}$
- Xác suất thực nghiệm luôn nằm trong khoảng từ $0$ đến $1$; có thể viết dưới dạng phân số, số thập phân hoặc tỉ số phần trăm.
- Xác suất thực nghiệm phụ thuộc vào người thực hiện và số lần thực hiện. Số lần thực hiện càng lớn thì xác suất thực nghiệm càng gần với khả năng thực sự xảy ra sự kiện.
- Dùng xác suất thực nghiệm để <b>dự đoán</b>: nếu xác suất thực nghiệm của $A$ là $p$ thì khi thực hiện $m$ lần, $A$ xảy ra khoảng $m \cdot p$ lần.
### 2. Ví dụ minh hoạ
?? Tung một đồng xu 50 lần thấy có 28 lần xuất hiện mặt N. Tính xác suất thực nghiệm xuất hiện mặt N và mặt S.
=> Xác suất thực nghiệm mặt N: $\dfrac{28}{50} = \dfrac{14}{25} = 0{,}56$.
=> Số lần mặt S: $50 - 28 = 22$; xác suất thực nghiệm mặt S: $\dfrac{22}{50} = \dfrac{11}{25} = 0{,}44$.
?? Gieo một xúc xắc 40 lần, kết quả ghi trong bảng. Tính xác suất thực nghiệm của sự kiện "Số chấm xuất hiện là số chẵn".
| Mặt | 1 chấm | 2 chấm | 3 chấm | 4 chấm | 5 chấm | 6 chấm |
|---|---|---|---|---|---|---|
| Số lần | 6 | 8 | 7 | 5 | 9 | 5 |
=> Kiểm tra tổng: $6 + 8 + 7 + 5 + 9 + 5 = 40$.
=> Số lần xuất hiện mặt chẵn: $8 + 5 + 5 = 18$.
=> Xác suất thực nghiệm: $\dfrac{18}{40} = \dfrac{9}{20} = 0{,}45$.
?? Một hộp có bóng xanh và bóng đỏ. Lấy ngẫu nhiên 1 bóng, ghi màu rồi trả lại; lặp lại 80 lần thấy 20 lần lấy được bóng xanh. Tính xác suất thực nghiệm lấy được bóng đỏ.
=> Số lần lấy được bóng đỏ: $80 - 20 = 60$.
=> Xác suất thực nghiệm lấy được bóng đỏ: $\dfrac{60}{80} = \dfrac{3}{4} = 75\%$.
?? Theo dõi 200 bệnh nhân điều trị bằng một loại thuốc, có 170 người khỏi bệnh. Nếu bệnh viện điều trị cho 1000 bệnh nhân bằng thuốc này, dự đoán có khoảng bao nhiêu người khỏi bệnh?
=> Xác suất thực nghiệm khỏi bệnh: $\dfrac{170}{200} = 0{,}85$.
=> Dự đoán số người khỏi bệnh trong 1000 người: $1000 \cdot 0{,}85 = 850$ (người).
### 3. Lỗi hay gặp
x Chia ngược: lấy tổng số lần chia cho số lần xảy ra, được kết quả lớn hơn 1. Nhớ: xác suất thực nghiệm không bao giờ lớn hơn 1.
x Dùng sai tổng số lần thực hiện (ví dụ chỉ cộng số lần của một vài mặt) làm mẫu số.
x Cho rằng xác suất thực nghiệm là kết quả cố định. Thực tế mỗi lần làm thí nghiệm có thể cho kết quả khác nhau.
### 4. Mẹo nhớ
> Xác suất thực nghiệm = <b>số lần xảy ra / tổng số lần thử</b> ("phần trên tổng").
> Dự đoán: số lần dự kiến = số lần thực hiện × xác suất thực nghiệm.
`});
