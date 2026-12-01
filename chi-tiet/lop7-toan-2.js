(window.DETAIL_SRC = window.DETAIL_SRC || []).push({
  key: '7|Toán',
  order: 2,
  text: String.raw`
# Chương IV. Tam giác bằng nhau
## Bài 12. Tổng các góc trong một tam giác
### 1. Lý thuyết trọng tâm
! <b>Định lí tổng ba góc trong một tam giác:</b> Tổng các góc của một tam giác bằng $180^\circ$.
- Trong $\triangle ABC$, ta luôn có: $\widehat{A} + \widehat{B} + \widehat{C} = 180^\circ$.
- Phân loại tam giác theo số đo góc:
| Loại tam giác | Đặc điểm về góc | Tên gọi các cạnh (nếu có) |
| Tam giác nhọn | Có ba góc đều nhọn (nhỏ hơn $90^\circ$) | Ba cạnh bình thường |
| Tam giác vuông | Có một góc vuông (bằng $90^\circ$) | Cạnh đối diện góc vuông là <b>cạnh huyền</b>; hai cạnh kề góc vuông là <b>cạnh góc vuông</b> |
| Tam giác tù | Có một góc tù (lớn hơn $90^\circ$) | Ba cạnh bình thường |
! <b>Tính chất tam giác vuông:</b> Trong một tam giác vuông, hai góc nhọn phụ nhau (tổng số đo bằng $90^\circ$).
- Nếu $\triangle ABC$ vuông tại $A$ ($\widehat{A} = 90^\circ$) thì $\widehat{B} + \widehat{C} = 90^\circ$.
- <b>Góc ngoài của tam giác</b> là góc kề bù với một góc của tam giác ấy.
! <b>Tính chất góc ngoài:</b> Mỗi góc ngoài của một tam giác có số đo bằng tổng số đo hai góc trong không kề với nó.
- Ví dụ: Nếu $\widehat{ACx}$ là góc ngoài tại đỉnh $C$ của $\triangle ABC$ thì $\widehat{ACx} = \widehat{A} + \widehat{B}$ (suy ra $\widehat{ACx} > \widehat{A}$ và $\widehat{ACx} > \widehat{B}$).
### 2. Ví dụ minh hoạ
?? Cho $\triangle ABC$ biết $\widehat{A} = 55^\circ$, $\widehat{B} = 75^\circ$. Tính số đo $\widehat{C}$ và cho biết $\triangle ABC$ là tam giác gì?
=> Áp dụng định lí tổng ba góc trong $\triangle ABC$: $\widehat{A} + \widehat{B} + \widehat{C} = 180^\circ$.
=> $\widehat{C} = 180^\circ - (\widehat{A} + \widehat{B}) = 180^\circ - (55^\circ + 75^\circ) = 180^\circ - 130^\circ = 50^\circ$.
=> Vì cả ba góc $\widehat{A} = 55^\circ$, $\widehat{B} = 75^\circ$, $\widehat{C} = 50^\circ$ đều nhỏ hơn $90^\circ$ nên $\triangle ABC$ là tam giác nhọn.
?? Cho $\triangle MNP$ vuông tại $M$ có $\widehat{N} = 37^\circ$. Tính số đo $\widehat{P}$.
=> Vì $\triangle MNP$ vuông tại $M$ nên hai góc nhọn $\widehat{N}$ và $\widehat{P}$ phụ nhau: $\widehat{N} + \widehat{P} = 90^\circ$.
=> $\widehat{P} = 90^\circ - \widehat{N} = 90^\circ - 37^\circ = 53^\circ$.
?? Cho $\triangle DEF$ có $\widehat{D} = 40^\circ$, $\widehat{E} = 65^\circ$. Trên tia đối của tia $FE$ lấy điểm $K$. Tính số đo $\widehat{DFK}$ bằng hai cách.
=> Cách 1 (dùng góc ngoài): $\widehat{DFK}$ là góc ngoài tại đỉnh $F$ của $\triangle DEF$ nên $\widehat{DFK} = \widehat{D} + \widehat{E} = 40^\circ + 65^\circ = 105^\circ$.
=> Cách 2 (dùng góc kề bù): Trong $\triangle DEF$, $\widehat{DFE} = 180^\circ - (40^\circ + 65^\circ) = 75^\circ$.
=> Vì $\widehat{DFK}$ và $\widehat{DFE}$ kề bù nên $\widehat{DFK} = 180^\circ - 75^\circ = 105^\circ$.
?? Tìm số đo $x$ trong $\triangle ABC$ biết $\widehat{A} = 2x$, $\widehat{B} = 3x$, $\widehat{C} = 4x$.
=> Áp dụng định lí tổng ba góc trong tam giác: $\widehat{A} + \widehat{B} + \widehat{C} = 180^\circ$.
=> $2x + 3x + 4x = 180^\circ \Rightarrow 9x = 180^\circ \Rightarrow x = 20^\circ$.
=> Khi đó $\widehat{A} = 40^\circ$, $\widehat{B} = 60^\circ$, $\widehat{C} = 80^\circ$.
### 3. Lỗi hay gặp
x Nhầm góc ngoài của tam giác với góc đối đỉnh của góc trong. Góc ngoài phải <b>kề bù</b> với một góc trong (tạo bởi một cạnh và tia đối của cạnh kia).
x Nghĩ rằng một tam giác có thể có hai góc tù hoặc hai góc vuông. Điều này sai vì tổng ba góc chỉ bằng $180^\circ$.
x Quên cộng góc thứ ba khi kiểm tra tam giác vuông: nếu chỉ biết $\widehat{A} = 40^\circ$, $\widehat{B} = 50^\circ$ thì phải tính $\widehat{C} = 180^\circ - 90^\circ = 90^\circ$ rồi mới kết luận vuông tại $C$.
### 4. Mẹo nhớ
> Mọi tam giác đều "chứa tròn $180^\circ$"; tam giác vuông đã mất $90^\circ$ cho góc vuông nên hai góc nhọn chia nhau $90^\circ$ còn lại.
> Góc ngoài tại một đỉnh bằng tổng hai góc trong "ở xa nó".

## Bài 13. Hai tam giác bằng nhau. Trường hợp bằng nhau thứ nhất của tam giác
### 1. Lý thuyết trọng tâm
! <b>Định nghĩa hai tam giác bằng nhau:</b> Hai tam giác bằng nhau là hai tam giác có các cạnh tương ứng bằng nhau và các góc tương ứng bằng nhau.
- Kí hiệu $\triangle ABC = \triangle A'B'C'$ nghĩa là:
- Các cặp cạnh tương ứng bằng nhau: $AB = A'B'$, $BC = B'C'$, $CA = C'A'$.
- Các cặp góc tương ứng bằng nhau: $\widehat{A} = \widehat{A'}$, $\widehat{B} = \widehat{B'}$, $\widehat{C} = \widehat{C'}$.
- <b>Quy ước viết kí hiệu:</b> Các chữ cái chỉ tên các đỉnh tương ứng được viết theo <b>cùng thứ tự</b> ($A$ tương ứng $A'$, $B$ tương ứng $B'$, $C$ tương ứng $C'$).
! <b>Trường hợp bằng nhau thứ nhất (cạnh – cạnh – cạnh, kí hiệu c.c.c):</b> Nếu ba cạnh của tam giác này bằng ba cạnh của tam giác kia thì hai tam giác đó bằng nhau.
- Nếu $\triangle ABC$ và $\triangle A'B'C'$ có $AB = A'B'$, $BC = B'C'$, $AC = A'C'$ thì $\triangle ABC = \triangle A'B'C'$ (c.c.c).
- <b>Ứng dụng:</b> Sau khi chứng minh hai tam giác bằng nhau theo c.c.c, ta suy ra các cặp góc tương ứng bằng nhau (dùng để chứng minh hai góc bằng nhau, tia phân giác, đường thẳng song song hoặc vuông góc).
### 2. Ví dụ minh hoạ
?? Cho $\triangle ABC = \triangle MNP$. Biết $AB = 4\text{ cm}$, $BC = 6\text{ cm}$, $MP = 5\text{ cm}$ và $\widehat{A} = 70^\circ$, $\widehat{N} = 50^\circ$. Tính các cạnh còn lại của hai tam giác và số đo $\widehat{C}$, $\widehat{P}$.
=> Vì $\triangle ABC = \triangle MNP$ nên các cạnh và góc tương ứng bằng nhau:
=> $MN = AB = 4\text{ cm}$; $NP = BC = 6\text{ cm}$; $AC = MP = 5\text{ cm}$.
=> $\widehat{M} = \widehat{A} = 70^\circ$; $\widehat{B} = \widehat{N} = 50^\circ$.
=> Trong $\triangle ABC$: $\widehat{C} = 180^\circ - (\widehat{A} + \widehat{B}) = 180^\circ - (70^\circ + 50^\circ) = 60^\circ$.
=> Suy ra $\widehat{P} = \widehat{C} = 60^\circ$.
?? Cho tứ giác $ABCD$ có $AB = AD$ và $CB = CD$. Chứng minh rằng $\triangle ABC = \triangle ADC$ và $AC$ là tia phân giác của $\widehat{BAD}$.
=> Xét $\triangle ABC$ và $\triangle ADC$ có:
=> $AB = AD$ (giả thiết); $CB = CD$ (giả thiết); $AC$ là cạnh chung.
=> Vậy $\triangle ABC = \triangle ADC$ (c.c.c).
=> Suy ra $\widehat{BAC} = \widehat{DAC}$ (hai góc tương ứng).
=> Vì tia $AC$ nằm giữa hai tia $AB$, $AD$ và $\widehat{BAC} = \widehat{DAC}$ nên $AC$ là tia phân giác của $\widehat{BAD}$.
?? Cho đoạn thẳng $AB$ có trung điểm $M$. Lấy điểm $C$ không thuộc đường thẳng $AB$ sao cho $CA = CB$. Chứng minh $CM \perp AB$.
=> Vì $M$ là trung điểm $AB$ nên $MA = MB$.
=> Xét $\triangle CMA$ và $\triangle CMB$ có: $CA = CB$ (giả thiết), $MA = MB$ (chứng minh trên), $CM$ là cạnh chung.
=> Vậy $\triangle CMA = \triangle CMB$ (c.c.c), suy ra $\widehat{CMA} = \widehat{CMB}$ (hai góc tương ứng).
=> Mặt khác $\widehat{CMA} + \widehat{CMB} = 180^\circ$ (hai góc kề bù), nên $\widehat{CMA} = \widehat{CMB} = 180^\circ : 2 = 90^\circ$.
=> Do đó $CM \perp AB$.
### 3. Lỗi hay gặp
x Viết sai thứ tự đỉnh tương ứng: ví dụ có $AB = DE$, $BC = EF$, $AC = DF$ nhưng lại viết $\triangle ABC = \triangle EDF$ (sai, phải là $\triangle ABC = \triangle DEF$).
x Quên nêu yếu tố "cạnh chung" khi chứng minh hai tam giác bằng nhau theo c.c.c.
x Kết luận ngay $AC$ là tia phân giác mà không chỉ ra hai góc tương ứng bằng nhau từ hai tam giác bằng nhau.
### 4. Mẹo nhớ
> Viết kí hiệu $\triangle ABC = \triangle A'B'C'$: luôn ghép đỉnh theo đúng cặp cạnh bằng nhau (đỉnh đối diện hai cạnh bằng nhau thì tương ứng với nhau).
> Muốn chứng minh hai góc bằng nhau mà đề chỉ cho độ dài các cạnh → nghĩ ngay tới trường hợp <b>c.c.c</b>.

## Bài 14. Trường hợp bằng nhau thứ hai và thứ ba của tam giác
### 1. Lý thuyết trọng tâm
! <b>Trường hợp bằng nhau thứ hai (cạnh – góc – cạnh, kí hiệu c.g.c):</b> Nếu hai cạnh và góc xen giữa của tam giác này bằng hai cạnh và góc xen giữa của tam giác kia thì hai tam giác đó bằng nhau.
- Nếu $\triangle ABC$ và $\triangle A'B'C'$ có $AB = A'B'$, $\widehat{B} = \widehat{B'}$, $BC = B'C'$ thì $\triangle ABC = \triangle A'B'C'$ (c.g.c).
- <b>Lưu ý quan trọng:</b> Góc phải là góc <b>xen giữa</b> hai cạnh đang xét (tạo bởi chính hai cạnh đó).
! <b>Trường hợp bằng nhau thứ ba (góc – cạnh – góc, kí hiệu g.c.g):</b> Nếu một cạnh và hai góc kề của tam giác này bằng một cạnh và hai góc kề của tam giác kia thì hai tam giác đó bằng nhau.
- Nếu $\triangle ABC$ và $\triangle A'B'C'$ có $\widehat{B} = \widehat{B'}$, $BC = B'C'$, $\widehat{C} = \widehat{C'}$ thì $\triangle ABC = \triangle A'B'C'$ (g.c.g).
- <b>Lưu ý quan trọng:</b> Hai góc phải <b>kề</b> với cạnh đang xét (đỉnh của hai góc là hai đầu mút của cạnh đó).
- Tóm tắt 3 trường hợp bằng nhau của tam giác thường:
| Trường hợp | Kí hiệu | Các yếu tố bằng nhau | Lưu ý vị trí |
| Thứ nhất | c.c.c | 3 cạnh | Không cần góc |
| Thứ hai | c.g.c | 2 cạnh và 1 góc | Góc phải <b>xen giữa</b> 2 cạnh |
| Thứ ba | g.c.g | 1 cạnh và 2 góc | 2 góc phải <b>kề</b> cạnh đó |
### 2. Ví dụ minh hoạ
?? Cho hai đoạn thẳng $AB$ và $CD$ cắt nhau tại trung điểm $O$ của mỗi đoạn. Chứng minh $AC = BD$ và $AC \parallel BD$.
=> Vì $O$ là trung điểm của $AB$ và $CD$ nên $OA = OB$, $OC = OD$.
=> Xét $\triangle OAC$ và $\triangle OBD$ có: $OA = OB$, $\widehat{AOC} = \widehat{BOD}$ (hai góc đối đỉnh), $OC = OD$.
=> Suy ra $\triangle OAC = \triangle OBD$ (c.g.c).
=> Do đó $AC = BD$ (hai cạnh tương ứng) và $\widehat{OAC} = \widehat{OBD}$ (hai góc tương ứng).
=> Vì $\widehat{OAC}$ và $\widehat{OBD}$ ở vị trí so le trong bằng nhau nên $AC \parallel BD$.
?? Cho $\triangle ABC$ và tia phân giác $AD$ của góc $A$ ($D \in BC$). Trên cạnh $AC$ lấy điểm $E$ sao cho $AE = AB$. Chứng minh $DB = DE$.
=> Vì $AD$ là tia phân giác của $\widehat{BAC}$ nên $\widehat{BAD} = \widehat{EAD}$.
=> Xét $\triangle ABD$ và $\triangle AED$ có: $AB = AE$ (giả thiết), $\widehat{BAD} = \widehat{EAD}$ (chứng minh trên), $AD$ là cạnh chung.
=> Vậy $\triangle ABD = \triangle AED$ (c.g.c).
=> Suy ra $DB = DE$ (hai cạnh tương ứng).
?? Cho đoạn thẳng $AB$ song song và bằng đoạn thẳng $CD$ ($A, C$ nằm cùng phía đối với $BD$ sao cho $AC$ cắt $BD$ tại $O$). Chứng minh $O$ là trung điểm của $AC$ và $BD$.
=> Vì $AB \parallel CD$ nên $\widehat{OAB} = \widehat{OCD}$ và $\widehat{OBA} = \widehat{ODC}$ (các cặp góc so le trong).
=> Xét $\triangle OAB$ và $\triangle OCD$ có: $\widehat{OAB} = \widehat{OCD}$, $AB = CD$ (giả thiết), $\widehat{OBA} = \widehat{ODC}$.
=> Suy ra $\triangle OAB = \triangle OCD$ (g.c.g).
=> Do đó $OA = OC$ và $OB = OD$ (các cạnh tương ứng), nên $O$ là trung điểm của $AC$ và $BD$.
?? Cho $\triangle ABC$ và $\triangle DEF$ có $\widehat{A} = \widehat{D} = 50^\circ$, $\widehat{B} = \widehat{E} = 60^\circ$ và $BC = EF = 7\text{ cm}$. Hai tam giác này có bằng nhau không?
=> Trong $\triangle ABC$: $\widehat{C} = 180^\circ - (50^\circ + 60^\circ) = 70^\circ$.
=> Trong $\triangle DEF$: $\widehat{F} = 180^\circ - (50^\circ + 60^\circ) = 70^\circ$.
=> Xét $\triangle ABC$ và $\triangle DEF$ có: $\widehat{B} = \widehat{E} = 60^\circ$, $BC = EF = 7\text{ cm}$, $\widehat{C} = \widehat{F} = 70^\circ$.
=> Vậy $\triangle ABC = \triangle DEF$ (g.c.g).
### 3. Lỗi hay gặp
x Dùng "c.c.g" (góc không xen giữa hai cạnh) để kết luận hai tam giác thường bằng nhau. Hai tam giác có 2 cạnh và 1 góc không xen giữa bằng nhau <b>chưa chắc</b> bằng nhau!
x Trong g.c.g, chọn một cạnh và hai góc nhưng một trong hai góc không kề cạnh ấy mà không tính góc thứ ba trước.
x Không nêu rõ lý do của từng cặp yếu tố bằng nhau (như đối đỉnh, so le trong, cạnh chung, giả thiết).
### 4. Mẹo nhớ
> Viết chữ c – g – c theo đúng thứ tự trên hình: đi từ cạnh thứ nhất → rẽ qua góc ở đỉnh chung → sang cạnh thứ hai.
> Nếu đề cho hai góc bất kì và một cạnh: luôn nhớ tổng ba góc bằng $180^\circ$ để suy ra góc thứ ba, rồi áp dụng <b>g.c.g</b>.

## Bài 15. Các trường hợp bằng nhau của tam giác vuông
### 1. Lý thuyết trọng tâm
- Hai tam giác vuông đã có sẵn một cặp góc vuông bằng nhau ($90^\circ$), nên chỉ cần thêm <b>hai</b> yếu tố thích hợp nữa (trong đó có ít nhất một cạnh).
- Có <b>4 trường hợp bằng nhau</b> của tam giác vuông:
| Trường hợp | Điều kiện bằng nhau | Bản chất / Kí hiệu |
| 1. Hai cạnh góc vuông | Hai cạnh góc vuông của tam giác vuông này bằng hai cạnh góc vuông của tam giác vuông kia | Suy ra từ c.g.c |
| 2. Cạnh góc vuông – góc nhọn kề | Một cạnh góc vuông và góc nhọn kề cạnh ấy bằng nhau | Suy ra từ g.c.g |
| 3. Cạnh huyền – góc nhọn | Cạnh huyền và một góc nhọn bằng nhau | c.h – g.n (suy ra từ g.c.g) |
| 4. Cạnh huyền – cạnh góc vuông | Cạnh huyền và một cạnh góc vuông bằng nhau | c.h – c.g.v (trường hợp đặc biệt) |
! <b>Trường hợp cạnh huyền – góc nhọn:</b> Nếu cạnh huyền và một góc nhọn của tam giác vuông này bằng cạnh huyền và một góc nhọn của tam giác vuông kia thì hai tam giác vuông đó bằng nhau.
! <b>Trường hợp cạnh huyền – cạnh góc vuông:</b> Nếu cạnh huyền và một cạnh góc vuông của tam giác vuông này bằng cạnh huyền và một cạnh góc vuông của tam giác vuông kia thì hai tam giác vuông đó bằng nhau.
- <b>Lưu ý trình bày:</b> Khi xét hai tam giác vuông, luôn ghi rõ "Xét $\triangle \ldots$ và $\triangle \ldots$ vuông tại $\ldots$ và $\ldots$" (hoặc ghi $\widehat{A} = \widehat{A'} = 90^\circ$).
### 2. Ví dụ minh hoạ
?? Cho góc nhọn $xOy$ và tia phân giác $Oz$. Lấy điểm $M$ thuộc tia $Oz$ ($M \ne O$). Kẻ $MH \perp Ox$ ($H \in Ox$) và $MK \perp Oy$ ($K \in Oy$). Chứng minh $MH = MK$ và $OH = OK$.
=> Vì $Oz$ là tia phân giác của $\widehat{xOy}$ nên $\widehat{MOH} = \widehat{MOK}$.
=> Xét $\triangle OMH$ vuông tại $H$ và $\triangle OMK$ vuông tại $K$ có:
=> $OM$ là cạnh huyền chung; $\widehat{MOH} = \widehat{MOK}$ (chứng minh trên).
=> Suy ra $\triangle OMH = \triangle OMK$ (cạnh huyền – góc nhọn).
=> Do đó $MH = MK$ và $OH = OK$ (các cạnh tương ứng).
?? Cho $\triangle ABC$ có $AB = AC$. Kẻ $AH \perp BC$ ($H \in BC$). Chứng minh $HB = HC$ và $AH$ là tia phân giác của $\widehat{BAC}$.
=> Xét $\triangle AHB$ vuông tại $H$ và $\triangle AHC$ vuông tại $H$ có:
=> $AB = AC$ (giả thiết, cạnh huyền); $AH$ là cạnh góc vuông chung.
=> Suy ra $\triangle AHB = \triangle AHC$ (cạnh huyền – cạnh góc vuông).
=> Do đó $HB = HC$ (hai cạnh tương ứng) và $\widehat{BAH} = \widehat{CAH}$ (hai góc tương ứng).
=> Vậy $AH$ là tia phân giác của $\widehat{BAC}$.
?? Cho $\triangle ABC$ vuông tại $A$ có $AB = 6\text{ cm}$, $BC = 10\text{ cm}$ và $\triangle DEF$ vuông tại $D$ có $DE = 6\text{ cm}$, $EF = 10\text{ cm}$. Biết $\widehat{B} = 53^\circ$, tính số đo $\widehat{F}$.
=> Xét $\triangle ABC$ vuông tại $A$ và $\triangle DEF$ vuông tại $D$ có:
=> Cạnh huyền $BC = EF = 10\text{ cm}$; cạnh góc vuông $AB = DE = 6\text{ cm}$.
=> Suy ra $\triangle ABC = \triangle DEF$ (cạnh huyền – cạnh góc vuông).
=> Do đó $\widehat{E} = \widehat{B} = 53^\circ$ (hai góc tương ứng).
=> Trong $\triangle DEF$ vuông tại $D$: $\widehat{F} = 90^\circ - \widehat{E} = 90^\circ - 53^\circ = 37^\circ$.
### 3. Lỗi hay gặp
x Thấy hai tam giác vuông có hai góc nhọn bằng nhau liền kết luận bằng nhau. Sai! Hai tam giác có 3 góc bằng nhau nhưng không có cạnh nào bằng nhau thì chỉ cùng hình dạng chứ không bằng nhau.
x Quên kiểm tra xem tam giác đã có góc vuông chưa mà vội áp dụng "cạnh huyền – cạnh góc vuông". Trường hợp này chỉ đúng cho <b>tam giác vuông</b>.
x Nhầm cạnh huyền với cạnh góc vuông: cạnh huyền luôn là cạnh đối diện với góc vuông.
### 4. Mẹo nhớ
> Với tam giác vuông, có 1 cặp góc $90^\circ$ "miễn phí": cứ tìm thêm <b>2 cạnh</b> (2 c.g.v hoặc c.h + c.g.v) hoặc <b>1 cạnh + 1 góc nhọn</b> tương ứng là đủ.
> Khi có đường cao $AH \perp BC$ trong tam giác có $AB = AC$, nghĩ ngay đến <b>cạnh huyền – cạnh góc vuông</b>.

## Bài 16. Tam giác cân. Đường trung trực của đoạn thẳng
### 1. Lý thuyết trọng tâm
! <b>Định nghĩa tam giác cân:</b> Tam giác cân là tam giác có hai cạnh bằng nhau.
- Trong $\triangle ABC$ cân tại $A$ ($AB = AC$): $AB$, $AC$ là hai <b>cạnh bên</b>; $BC$ là <b>cạnh đáy</b>; $\widehat{A}$ là <b>góc ở đỉnh</b>; $\widehat{B}$, $\widehat{C}$ là hai <b>góc ở đáy</b>.
! <b>Tính chất tam giác cân:</b> Trong một tam giác cân, hai góc ở đáy bằng nhau.
- Nếu $\triangle ABC$ cân tại $A$ thì $\widehat{B} = \widehat{C}$ và $\widehat{B} = \widehat{C} = \dfrac{180^\circ - \widehat{A}}{2}$; $\widehat{A} = 180^\circ - 2\widehat{B}$.
! <b>Dấu hiệu nhận biết tam giác cân:</b> Nếu một tam giác có hai góc bằng nhau thì tam giác đó là tam giác cân.
- <b>Các tam giác đặc biệt:</b>
| Loại tam giác | Định nghĩa | Tính chất về góc |
| Tam giác vuông cân | Tam giác vuông có hai cạnh góc vuông bằng nhau | Góc ở đỉnh bằng $90^\circ$; mỗi góc ở đáy bằng $45^\circ$ |
| Tam giác đều | Tam giác có ba cạnh bằng nhau | Ba góc bằng nhau và mỗi góc bằng $60^\circ$ |
- <b>Nhận biết tam giác đều:</b> Tam giác có 3 cạnh bằng nhau, hoặc 3 góc bằng nhau, hoặc tam giác cân có một góc bằng $60^\circ$ là tam giác đều.
! <b>Đường trung trực của đoạn thẳng:</b> Đường thẳng vuông góc với một đoạn thẳng tại trung điểm của nó được gọi là đường trung trực của đoạn thẳng ấy.
! <b>Tính chất đường trung trực:</b> Điểm nằm trên đường trung trực của một đoạn thẳng thì cách đều hai mút của đoạn thẳng đó.
- Ngược lại, điểm cách đều hai mút của một đoạn thẳng thì nằm trên đường trung trực của đoạn thẳng đó.
- Nếu $d$ là đường trung trực của $AB$ và $M \in d$ thì $MA = MB$ (nếu $M \notin AB$ thì $\triangle MAB$ cân tại $M$).
### 2. Ví dụ minh hoạ
?? Cho $\triangle ABC$ cân tại $A$. Tính các góc còn lại biết: a) $\widehat{A} = 50^\circ$; b) $\widehat{B} = 70^\circ$.
=> Vì $\triangle ABC$ cân tại $A$ nên $\widehat{B} = \widehat{C}$.
=> a) Ta có $\widehat{A} + \widehat{B} + \widehat{C} = 180^\circ \Rightarrow 50^\circ + 2\widehat{B} = 180^\circ$.
=> $2\widehat{B} = 130^\circ \Rightarrow \widehat{B} = \widehat{C} = 65^\circ$.
=> b) Vì $\widehat{B} = 70^\circ$ nên $\widehat{C} = 70^\circ$.
=> $\widehat{A} = 180^\circ - 2 \cdot 70^\circ = 180^\circ - 140^\circ = 40^\circ$.
?? Cho $\triangle ABC$ cân tại $A$ có $\widehat{B} = 60^\circ$ và $AB = 5\text{ cm}$. Tính chu vi $\triangle ABC$.
=> Vì $\triangle ABC$ cân tại $A$ nên $\widehat{C} = \widehat{B} = 60^\circ$.
=> Suy ra $\widehat{A} = 180^\circ - (60^\circ + 60^\circ) = 60^\circ$.
=> Do $\widehat{A} = \widehat{B} = \widehat{C} = 60^\circ$ nên $\triangle ABC$ là tam giác đều, suy ra $AB = AC = BC = 5\text{ cm}$.
=> Chu vi $\triangle ABC$ là $5 \cdot 3 = 15\text{ cm}$.
?? Cho $\triangle ABC$ có $AB = 6\text{ cm}$, $AC = 9\text{ cm}$. Đường trung trực của đoạn thẳng $AC$ cắt cạnh $BC$ tại $M$. Biết $BC = 11\text{ cm}$, tính chu vi $\triangle ABM$.
=> Vì $M$ nằm trên đường trung trực của $AC$ nên $MA = MC$.
=> Chu vi $\triangle ABM$ là: $P = AB + BM + MA$.
=> Thay $MA = MC$, ta được: $P = AB + BM + MC = AB + BC$.
=> Vậy $P = 6 + 11 = 17\text{ cm}$.
?? Cho $\triangle ABC$ cân tại $A$. Trên tia đối của tia $BC$ lấy $D$, trên tia đối của tia $CB$ lấy $E$ sao cho $BD = CE$. Chứng minh $\triangle ADE$ cân tại $A$.
=> Vì $\triangle ABC$ cân tại $A$ nên $AB = AC$ và $\widehat{ABC} = \widehat{ACB}$.
=> Ta có $\widehat{ABD} = 180^\circ - \widehat{ABC}$ và $\widehat{ACE} = 180^\circ - \widehat{ACB}$ (các cặp góc kề bù), suy ra $\widehat{ABD} = \widehat{ACE}$.
=> Xét $\triangle ABD$ và $\triangle ACE$ có: $AB = AC$, $\widehat{ABD} = \widehat{ACE}$, $BD = CE$ (giả thiết).
=> Suy ra $\triangle ABD = \triangle ACE$ (c.g.c), nên $AD = AE$.
=> Vậy $\triangle ADE$ cân tại $A$.
### 3. Lỗi hay gặp
x Nhầm đỉnh cân: cho $\triangle ABC$ cân tại $B$ nhưng lại viết $\widehat{B} = \widehat{C}$. Cân tại $B$ nghĩa là $BA = BC$, hai góc ở đáy là $\widehat{A} = \widehat{C}$.
x Chỉ kiểm tra đường thẳng vuông góc với đoạn thẳng (hoặc chỉ đi qua trung điểm) mà đã kết luận là đường trung trực. Đường trung trực phải thoả mãn <b>cả hai</b>: vuông góc và đi qua trung điểm.
x Quên kiểm tra hai trường hợp khi đề chỉ nói "tam giác cân có một góc $50^\circ$" mà không nói rõ góc ở đỉnh hay góc ở đáy.
### 4. Mẹo nhớ
> Cân tại đỉnh nào thì <b>hai cạnh xuất phát từ đỉnh đó bằng nhau</b>, và <b>hai góc còn lại bằng nhau</b>.
> Trung trực = <b>Trung</b> (đi qua trung điểm) + <b>Trực</b> (vuông góc). Mọi điểm trên đó đều cách đều hai đầu mút.

# Chương V. Thu thập và biểu diễn dữ liệu
## Bài 17. Thu thập và phân loại dữ liệu
### 1. Lý thuyết trọng tâm
- <b>Thu thập dữ liệu</b> là bước đầu tiên trong thống kê. Các cách thu thập phổ biến: quan sát trực tiếp, làm thí nghiệm, lập phiếu khảo sát (bảng hỏi), phỏng vấn, hoặc tra cứu từ nguồn có sẵn (sách, báo, trang web chính thống).
! <b>Phân loại dữ liệu:</b> Dữ liệu được chia làm hai loại chính: <b>dữ liệu là số</b> (số liệu) và <b>dữ liệu không là số</b>.
| Loại dữ liệu | Phân nhóm chi tiết | Ví dụ minh hoạ |
| Dữ liệu là số (số liệu) | Kết quả đo đạc, đếm được bằng số | Chiều cao (cm), điểm kiểm tra, số học sinh mỗi lớp |
| Dữ liệu không là số | Có thể sắp thứ tự | Xếp loại (Tốt, Khá, Đạt, Chưa đạt); mức độ hài lòng (Rất thích, Thích, Bình thường, Không thích) |
| Dữ liệu không là số | Không thể sắp thứ tự | Tên môn học yêu thích, phương tiện đi học, màu sắc, tên tỉnh/thành phố |
! <b>Tính đại diện của dữ liệu:</b> Để kết quả khảo sát có thể dùng để kết luận cho toàn bộ đối tượng quan tâm, mẫu dữ liệu thu thập được phải đảm bảo <b>tính đại diện</b> (khách quan, không chỉ chọn một nhóm thiên lệch, quy mô đủ lớn).
- Ví dụ: Muốn tìm hiểu môn thể thao yêu thích của học sinh toàn trường, nếu chỉ hỏi các bạn trong câu lạc bộ bóng đá thì dữ liệu <b>không có tính đại diện</b>.
### 2. Ví dụ minh hoạ
?? Phân loại các dữ liệu sau thành: (a) dữ liệu là số; (b) dữ liệu không là số có thể sắp thứ tự; (c) dữ liệu không là số không thể sắp thứ tự:
1) Thời gian đi từ nhà đến trường (phút); 2) Phương tiện đi học (xe đạp, đi bộ, xe buýt, bố mẹ chở); 3) Đánh giá chất lượng bữa ăn bán trú (Rất ngon, Ngon, Bình thường, Chưa ngon).
=> 1) Thời gian (phút) là <b>dữ liệu là số</b> (số liệu).
=> 2) Phương tiện đi học là <b>dữ liệu không là số, không thể sắp thứ tự</b>.
=> 3) Đánh giá chất lượng bữa ăn là <b>dữ liệu không là số, có thể sắp thứ tự</b> (từ cao xuống thấp hoặc ngược lại).
?? Một nhà trường muốn khảo sát ý kiến của học sinh toàn trường về việc mở thêm câu lạc bộ cờ vua. Ban tổ chức chỉ phát phiếu khảo sát cho học sinh lớp 7A. Kết quả thu được có đảm bảo tính đại diện cho toàn trường không? Vì sao?
=> Kết quả thu được <b>không đảm bảo tính đại diện</b> cho học sinh toàn trường.
=> Vì chỉ khảo sát một lớp 7A (một khối, số lượng ít), không phản ánh được sở thích của học sinh các lớp khác và các khối 6, 8, 9.
=> Cách khắc phục: chọn ngẫu nhiên một số học sinh ở tất cả các khối lớp (6, 7, 8, 9) để phát phiếu khảo sát.
?? Bảng thống kê cỡ giày của 10 học sinh lớp 7B ghi được: 36; 37; 38; 37; 39; 38; 37; 40; 38; 37. Dữ liệu này thuộc loại nào? Cỡ giày nào phổ biến nhất?
=> Đây là <b>dữ liệu là số</b> (số liệu).
=> Đếm số lần xuất hiện: cỡ 36 (1 bạn), cỡ 37 (4 bạn), cỡ 38 (3 bạn), cỡ 39 (1 bạn), cỡ 40 (1 bạn).
=> Vậy cỡ giày phổ biến nhất là cỡ 37 (chiếm 4 trên 10 học sinh).
### 3. Lỗi hay gặp
x Thấy mã số (như số báo danh, biển số xe, số điện thoại) là chữ số liền cho là số liệu để tính trung bình cộng. Những dữ liệu này chỉ dùng để phân biệt đối tượng (dữ liệu định danh), không mang ý nghĩa đo đếm.
x Nhầm lẫn giữa dữ liệu không là số "có thể sắp thứ tự" và "không thể sắp thứ tự". Ví dụ: đánh giá Tốt – Khá – Đạt là có thứ tự rõ ràng, còn tên các môn học là không có thứ tự.
x Khảo sát trên nhóm quá hẹp hoặc thiên lệch (ví dụ chỉ hỏi học sinh nam về đồng phục cả trường) rồi kết luận cho toàn thể.
### 4. Mẹo nhớ
> Phân loại dữ liệu theo 2 bước: Bước 1 hỏi "Có phải số đo/đếm không?" → nếu không, Bước 2 hỏi "Có xếp hạng cao – thấp được không?".
> Dữ liệu muốn <b>đại diện</b> phải "đủ rộng, ngẫu nhiên, không thiên vị".

## Bài 18. Biểu đồ hình quạt tròn
### 1. Lý thuyết trọng tâm
- <b>Biểu đồ hình quạt tròn</b> dùng để biểu diễn <b>tỉ lệ phần trăm</b> (cơ cấu) của từng thành phần so với toàn thể.
- Các yếu tố của biểu đồ hình quạt tròn: tiêu đề, hình tròn chia thành các hình quạt, chú giải (tên các thành phần), và các tỉ lệ phần trăm ghi trên từng hình quạt.
! <b>Tính chất tổng:</b> Tổng tỉ lệ phần trăm của tất cả các hình quạt trong một biểu đồ hình quạt tròn luôn bằng $100\%$.
! <b>Công thức chuyển đổi:</b>
| Đại lượng cần tìm | Công thức tính |
| Giá trị của một thành phần | $\text{Giá trị} = \text{Tổng số} \cdot \dfrac{p}{100}$ (với $p\%$ là tỉ lệ của thành phần) |
| Tỉ lệ phần trăm của thành phần | $p\% = \dfrac{\text{Giá trị thành phần}}{\text{Tổng số}} \cdot 100\%$ |
| Góc ở tâm của hình quạt ứng với $p\%$ | $\alpha = \dfrac{p}{100} \cdot 360^\circ = p \cdot 3{,}6^\circ$ |
- <b>Đọc và phân tích biểu đồ:</b>
- Hình quạt có tỉ lệ phần trăm lớn hơn thì diện tích (và góc ở tâm) lớn hơn, biểu diễn thành phần chiếm tỉ trọng lớn hơn.
- Lưu ý: Hai biểu đồ hình quạt tròn của hai tổng thể khác nhau có thể cùng một tỉ lệ phần trăm nhưng số lượng thực tế khác nhau (do tổng số khác nhau).
### 2. Ví dụ minh hoạ
?? Biểu đồ hình quạt tròn biểu diễn tỉ lệ học sinh lớp 7A theo môn thể thao yêu thích (mỗi học sinh chọn 1 môn) gồm: Bóng đá $40\%$, Cầu lông $25\%$, Bơi lội $20\%$, còn lại là Bóng rổ. Biết lớp 7A có 40 học sinh. Tính tỉ lệ phần trăm và số học sinh thích Bóng rổ.
=> Tổng các tỉ lệ phần trăm bằng $100\%$, nên tỉ lệ học sinh thích Bóng rổ là:
=> $100\% - (40\% + 25\% + 20\%) = 100\% - 85\% = 15\%$.
=> Số học sinh thích Bóng rổ là: $40 \cdot 15\% = 40 \cdot \dfrac{15}{100} = 6$ (học sinh).
?? Một cửa hàng bán 200 quyển sách trong tuần, gồm: 90 quyển Toán, 50 quyển Văn, 40 quyển Tiếng Anh và 20 quyển Khoa học. Tính tỉ lệ phần trăm và góc ở tâm của từng hình quạt khi biểu diễn bằng biểu đồ hình quạt tròn.
=> Tỉ lệ phần trăm từng loại:
=> Toán: $\dfrac{90}{200} \cdot 100\% = 45\%$; Văn: $\dfrac{50}{200} \cdot 100\% = 25\%$; Tiếng Anh: $\dfrac{40}{200} \cdot 100\% = 20\%$; Khoa học: $\dfrac{20}{200} \cdot 100\% = 10\%$.
=> Kiểm tra tổng: $45\% + 25\% + 20\% + 10\% = 100\%$ (đúng).
=> Góc ở tâm tương ứng (nhân tỉ lệ với $3{,}6^\circ$):
=> Toán: $45 \cdot 3{,}6^\circ = 162^\circ$; Văn: $25 \cdot 3{,}6^\circ = 90^\circ$; Tiếng Anh: $20 \cdot 3{,}6^\circ = 72^\circ$; Khoa học: $10 \cdot 3{,}6^\circ = 36^\circ$.
?? Biểu đồ hình quạt tròn cho biết cơ cấu chi tiêu tháng của gia đình An gồm: Ăn uống $45\%$, Học tập $25\%$, Điện nước và sinh hoạt $15\%$, Tiết kiệm $15\%$. Biết tháng đó gia đình An chi $3\,000\,000$ đồng cho việc Học tập. Tính tổng chi tiêu tháng và số tiền chi cho Ăn uống.
=> Số tiền Học tập chiếm $25\%$ tổng chi tiêu, nên tổng chi tiêu tháng là:
=> $3\,000\,000 : 25\% = 3\,000\,000 : \dfrac{25}{100} = 3\,000\,000 \cdot 4 = 12\,000\,000$ (đồng).
=> Số tiền chi cho Ăn uống ($45\%$) là: $12\,000\,000 \cdot \dfrac{45}{100} = 5\,400\,000$ (đồng).
### 3. Lỗi hay gặp
x Quên kiểm tra tổng các tỉ lệ phần trăm có đúng bằng $100\%$ hay không khi tìm thành phần còn thiếu hoặc khi lập biểu đồ.
x So sánh trực tiếp phần trăm giữa hai biểu đồ có tổng số khác nhau rồi kết luận về số lượng tuyệt đối. Ví dụ $30\%$ của 200 người (60 người) lớn hơn $50\%$ của 100 người (50 người).
x Tính nhầm góc ở tâm: lấy $p \cdot 360^\circ$ thay vì $\dfrac{p}{100} \cdot 360^\circ$.
### 4. Mẹo nhớ
> Cả hình tròn là $100\%$ ứng với $360^\circ$, nên cứ $1\%$ ứng với $3{,}6^\circ$; $25\%$ là góc vuông $90^\circ$; $50\%$ là nửa hình tròn $180^\circ$.
> Biết tổng → <b>nhân</b> phần trăm ra thành phần; biết thành phần → <b>chia</b> phần trăm ra tổng.

## Bài 19. Biểu đồ đoạn thẳng
### 1. Lý thuyết trọng tâm
! <b>Công dụng:</b> Biểu đồ đoạn thẳng dùng để biểu diễn <b>sự thay đổi</b> (xu thế tăng, giảm) của một đại lượng theo <b>thời gian</b>.
- <b>Cấu tạo biểu đồ đoạn thẳng:</b>
- <b>Trục ngang:</b> biểu diễn các mốc thời gian (giờ, ngày, tháng, năm...).
- <b>Trục đứng:</b> biểu diễn đại lượng thống kê (nhiệt độ, lượng mưa, doanh thu, số học sinh...) kèm đơn vị đo.
- <b>Các điểm biểu diễn:</b> ứng với mỗi mốc thời gian $t$ và giá trị $y$, xác định điểm có vị trí tương ứng.
- <b>Đường gấp khúc:</b> nối liên tiếp các điểm từ trái sang phải bằng các đoạn thẳng.
- <b>Tiêu đề:</b> ghi rõ nội dung mà biểu đồ biểu diễn.
- <b>Cách đọc xu thế từ hình dạng đoạn thẳng (từ trái sang phải):</b>
| Hình dạng đoạn thẳng | Ý nghĩa về đại lượng |
| Đi lên (dốc lên) | Đại lượng <b>tăng</b> (càng dốc thì tăng càng nhanh) |
| Đi xuống (dốc xuống) | Đại lượng <b>giảm</b> (càng dốc thì giảm càng nhanh) |
| Nằm ngang | Đại lượng <b>không đổi</b> |
! <b>Tỉ lệ phần trăm tăng (hoặc giảm)</b> từ giá trị cũ $a$ sang giá trị mới $b$: $\dfrac{\lvert b - a \rvert}{a} \cdot 100\%$.
- <b>Các bước vẽ biểu đồ đoạn thẳng:</b> (1) Vẽ hai trục ngang và đứng vuông góc, chọn đơn vị chia đều trên trục đứng; (2) Ghi mốc thời gian trên trục ngang và số liệu trên trục đứng; (3) Chấm các điểm tương ứng từng cặp (thời gian, giá trị); (4) Nối các điểm liên tiếp bằng đoạn thẳng; (5) Ghi tiêu đề và chú thích đơn vị.
### 2. Ví dụ minh hoạ
?? Nhiệt độ tại Hà Nội vào một ngày mùa thu được ghi lại theo giờ: 6h: $22^\circ\text{C}$; 9h: $25^\circ\text{C}$; 12h: $30^\circ\text{C}$; 15h: $31^\circ\text{C}$; 18h: $27^\circ\text{C}$; 21h: $24^\circ\text{C}$.
a) Trong khoảng thời gian nào nhiệt độ tăng nhanh nhất?
b) Nhiệt độ cao nhất và thấp nhất trong ngày là bao nhiêu? Chênh lệch bao nhiêu độ?
=> a) Tính mức tăng nhiệt độ giữa các mốc liên tiếp (mỗi khoảng đều là 3 giờ):
=> Từ 6h đến 9h: tăng $25 - 22 = 3^\circ\text{C}$.
=> Từ 9h đến 12h: tăng $30 - 25 = 5^\circ\text{C}$.
=> Từ 12h đến 15h: tăng $31 - 30 = 1^\circ\text{C}$. (Từ 15h trở đi nhiệt độ giảm).
=> Vậy nhiệt độ tăng nhanh nhất trong khoảng từ 9h đến 12h.
=> b) Nhiệt độ cao nhất là $31^\circ\text{C}$ (lúc 15h), thấp nhất là $22^\circ\text{C}$ (lúc 6h).
=> Chênh lệch là $31 - 22 = 9^\circ\text{C}$.
?? Doanh thu (triệu đồng) của một cửa hàng từ tháng 1 đến tháng 4 lần lượt là: Tháng 1: 80; Tháng 2: 100; Tháng 3: 100; Tháng 4: 125.
a) Mô tả xu thế doanh thu qua các tháng.
b) Doanh thu tháng 2 tăng bao nhiêu phần trăm so với tháng 1? Doanh thu tháng 4 tăng bao nhiêu phần trăm so với tháng 3?
=> a) Từ tháng 1 đến tháng 2 doanh thu tăng; từ tháng 2 đến tháng 3 doanh thu không đổi (đoạn thẳng nằm ngang); từ tháng 3 đến tháng 4 doanh thu tiếp tục tăng.
=> b) Mức tăng tháng 2 so với tháng 1: $\dfrac{100 - 80}{80} \cdot 100\% = \dfrac{20}{80} \cdot 100\% = 25\%$.
=> Mức tăng tháng 4 so với tháng 3: $\dfrac{125 - 100}{100} \cdot 100\% = 25\%$.
?? Lượng mưa trung bình (mm) của một địa phương trong 4 quý lần lượt là: Quý I: 60; Quý II: 180; Quý III: 320; Quý IV: 140. Tính tổng lượng mưa cả năm và lượng mưa trung bình mỗi quý.
=> Tổng lượng mưa cả năm là: $60 + 180 + 320 + 140 = 700\text{ mm}$.
=> Lượng mưa trung bình mỗi quý là: $700 : 4 = 175\text{ mm}$.
### 3. Lỗi hay gặp
x Chia khoảng cách các vạch trên trục đứng không đều nhau (ví dụ khoảng từ 0 đến 10 bằng khoảng từ 10 đến 50), làm biến dạng độ dốc và gây hiểu nhầm về xu thế.
x Dùng biểu đồ đoạn thẳng cho dữ liệu không phải theo thời gian (như so sánh số học sinh các lớp 7A, 7B, 7C – trường hợp này nên dùng biểu đồ cột).
x Tính phần trăm tăng/giảm nhưng chia cho giá trị mới thay vì giá trị ban đầu (mốc so sánh).
### 4. Mẹo nhớ
> Chọn biểu đồ: <b>Cơ cấu phần trăm</b> → hình quạt tròn; <b>Thay đổi theo thời gian</b> → đoạn thẳng; <b>So sánh số lượng các nhóm rời rạc</b> → cột.
> Tính phần trăm tăng/giảm so với A: luôn lấy $\text{Hiệu} : A \cdot 100\%$ (chia cho đối tượng đứng sau chữ "so với").

# Chương VI. Tỉ lệ thức và đại lượng tỉ lệ
## Bài 20. Tỉ lệ thức
### 1. Lý thuyết trọng tâm
! <b>Định nghĩa:</b> Tỉ lệ thức là đẳng thức của hai tỉ số: $\dfrac{a}{b} = \dfrac{c}{d}$ (với $b, d \ne 0$).
- Tỉ lệ thức $\dfrac{a}{b} = \dfrac{c}{d}$ còn được viết là $a : b = c : d$.
- Các số $a, b, c, d$ gọi là các <b>số hạng</b> của tỉ lệ thức. Trong đó $a, d$ gọi là <b>ngoại tỉ</b> (số hạng ngoài), $b, c$ gọi là <b>trung tỉ</b> (số hạng trong).
! <b>Tính chất 1 (tính chất cơ bản):</b> Nếu $\dfrac{a}{b} = \dfrac{c}{d}$ thì $a \cdot d = b \cdot c$ (tích chéo bằng nhau).
! <b>Tính chất 2 (lập tỉ lệ thức từ đẳng thức tích):</b> Nếu $a \cdot d = b \cdot c$ và $a, b, c, d \ne 0$ thì ta có 4 tỉ lệ thức:
| Tỉ lệ thức 1 | Tỉ lệ thức 2 | Tỉ lệ thức 3 | Tỉ lệ thức 4 |
| $\dfrac{a}{b} = \dfrac{c}{d}$ | $\dfrac{a}{c} = \dfrac{b}{d}$ | $\dfrac{d}{b} = \dfrac{c}{a}$ | $\dfrac{d}{c} = \dfrac{b}{a}$ |
- <b>Tìm số hạng chưa biết:</b> Từ $\dfrac{a}{b} = \dfrac{c}{d} \Rightarrow ad = bc$, ta rút ra: $a = \dfrac{bc}{d}$; $b = \dfrac{ad}{c}$; $c = \dfrac{ad}{b}$; $d = \dfrac{bc}{a}$.
- Muốn kiểm tra hai tỉ số có lập thành tỉ lệ thức hay không, ta rút gọn hai tỉ số về phân số tối giản rồi so sánh (hoặc kiểm tra tích chéo $ad = bc$).
### 2. Ví dụ minh hoạ
?? Hai tỉ số sau có lập thành tỉ lệ thức không? a) $\dfrac{15}{21}$ và $\dfrac{30}{42}$; b) $3{,}5 : 5{,}25$ và $14 : 21$.
=> a) Rút gọn: $\dfrac{15}{21} = \dfrac{5}{7}$ và $\dfrac{30}{42} = \dfrac{5}{7}$. Hai tỉ số bằng nhau nên lập thành tỉ lệ thức: $\dfrac{15}{21} = \dfrac{30}{42}$.
=> b) Đổi sang phân số: $3{,}5 : 5{,}25 = \dfrac{350}{525} = \dfrac{2}{3}$ và $14 : 21 = \dfrac{2}{3}$.
=> Hai tỉ số bằng nhau nên lập thành tỉ lệ thức: $3{,}5 : 5{,}25 = 14 : 21$.
?? Tìm $x$ biết: a) $\dfrac{x}{6} = \dfrac{-5}{12}$; b) $\dfrac{2x - 1}{3} = \dfrac{5}{6}$.
=> a) Từ $\dfrac{x}{6} = \dfrac{-5}{12}$, nhân chéo được $12x = 6 \cdot (-5) = -30$.
=> Suy ra $x = \dfrac{-30}{12} = -\dfrac{5}{2}$.
=> b) Từ $\dfrac{2x - 1}{3} = \dfrac{5}{6}$, nhân chéo được $6(2x - 1) = 3 \cdot 5 = 15$.
=> $12x - 6 = 15 \Rightarrow 12x = 21 \Rightarrow x = \dfrac{21}{12} = \dfrac{7}{4}$.
?? Lập tất cả các tỉ lệ thức có thể được từ đẳng thức $4 \cdot 15 = 6 \cdot 10$.
=> Vì cả 4 số $4; 15; 6; 10$ đều khác 0 và $4 \cdot 15 = 6 \cdot 10$, ta lập được 4 tỉ lệ thức:
=> $\dfrac{4}{6} = \dfrac{10}{15}$; $\quad \dfrac{4}{10} = \dfrac{6}{15}$; $\quad \dfrac{15}{6} = \dfrac{10}{4}$; $\quad \dfrac{15}{10} = \dfrac{6}{4}$.
?? Thay tỉ số giữa các số hữu tỉ bằng tỉ số giữa các số nguyên: $1{,}2 : 1{,}35$ và $\dfrac{3}{4} : \dfrac{5}{6}$.
=> $1{,}2 : 1{,}35 = \dfrac{120}{135} = \dfrac{8}{9} = 8 : 9$.
=> $\dfrac{3}{4} : \dfrac{5}{6} = \dfrac{3}{4} \cdot \dfrac{6}{5} = \dfrac{18}{20} = \dfrac{9}{10} = 9 : 10$.
### 3. Lỗi hay gặp
x Từ $a \cdot d = b \cdot c$ lại viết $\dfrac{a}{d} = \dfrac{b}{c}$. Sai! Hai số cùng nằm trong một tích ($a$ và $d$) phải đứng <b>chéo nhau</b> trong tỉ lệ thức, không được đứng cùng một phân số.
x Quên điều kiện $a, b, c, d \ne 0$ khi lập đủ 4 tỉ lệ thức từ đẳng thức tích (mẫu số không được bằng 0).
x Nhân chéo nhầm dấu khi có số âm, ví dụ $\dfrac{x}{-4} = \dfrac{3}{2} \Rightarrow 2x = 12$ (sai, phải là $2x = -12 \Rightarrow x = -6$).
### 4. Mẹo nhớ
> Quy tắc <b>"tích chéo"</b>: hai số nhân với nhau trong đẳng thức $ad = bc$ thì luôn nằm trên cùng một <b>đường chéo</b> của tỉ lệ thức.
> Tìm một số trong 4 số của tỉ lệ thức: lấy <b>tích hai số nằm chéo nhau đã biết</b> chia cho số còn lại.

## Bài 21. Tính chất của dãy tỉ số bằng nhau
### 1. Lý thuyết trọng tâm
! <b>Tính chất của dãy hai tỉ số bằng nhau:</b> Từ tỉ lệ thức $\dfrac{a}{b} = \dfrac{c}{d}$ ta suy ra:
! $\dfrac{a}{b} = \dfrac{c}{d} = \dfrac{a + c}{b + d} = \dfrac{a - c}{b - d}$ (giả thiết các tỉ số đều có nghĩa, tức $b + d \ne 0$, $b - d \ne 0$).
! <b>Mở rộng cho dãy ba tỉ số bằng nhau:</b> Từ $\dfrac{a}{b} = \dfrac{c}{d} = \dfrac{e}{f}$ ta suy ra:
! $\dfrac{a}{b} = \dfrac{c}{d} = \dfrac{e}{f} = \dfrac{a + c + e}{b + d + f} = \dfrac{a - c + e}{b - d + f} = \dfrac{a + c - e}{b + d - f}$ (với điều kiện các mẫu khác 0).
- <b>Cách diễn đạt:</b> Khi có $\dfrac{x}{2} = \dfrac{y}{3} = \dfrac{z}{5}$, ta nói ba số $x, y, z$ <b>tỉ lệ với</b> các số $2; 3; 5$, và viết gọn là $x : y : z = 2 : 3 : 5$.
- <b>Hai phương pháp giải bài toán tìm $x, y, z$:</b>
- <b>Cách 1 (dùng tính chất dãy tỉ số bằng nhau):</b> Biến đổi để tử xuất hiện đúng tổng hoặc hiệu mà đề bài cho (có thể nhân cả tử và mẫu của một tỉ số với cùng một số khác 0).
- <b>Cách 2 (đặt giá trị chung bằng $k$):</b> Đặt $\dfrac{x}{a} = \dfrac{y}{b} = \dfrac{z}{c} = k \Rightarrow x = ak,\ y = bk,\ z = ck$, rồi thay vào điều kiện còn lại để tìm $k$. Cách này rất hiệu quả khi đề cho <b>tích</b> $xyz$ hoặc tổng bình phương $x^2 + y^2$.
### 2. Ví dụ minh hoạ
?? Tìm hai số $x, y$ biết $\dfrac{x}{3} = \dfrac{y}{5}$ và $x + y = 32$.
=> Áp dụng tính chất của dãy tỉ số bằng nhau:
=> $\dfrac{x}{3} = \dfrac{y}{5} = \dfrac{x + y}{3 + 5} = \dfrac{32}{8} = 4$.
=> Suy ra $x = 3 \cdot 4 = 12$ và $y = 5 \cdot 4 = 20$.
=> Kiểm tra: $12 + 20 = 32$ và $\dfrac{12}{3} = \dfrac{20}{5} = 4$ (đúng).
?? Tìm $x, y, z$ biết $\dfrac{x}{2} = \dfrac{y}{3} = \dfrac{z}{4}$ và $x - y + 2z = 21$.
=> Nhân cả tử và mẫu của tỉ số thứ ba với 2: $\dfrac{z}{4} = \dfrac{2z}{8}$.
=> Áp dụng tính chất của dãy tỉ số bằng nhau:
=> $\dfrac{x}{2} = \dfrac{y}{3} = \dfrac{2z}{8} = \dfrac{x - y + 2z}{2 - 3 + 8} = \dfrac{21}{7} = 3$.
=> Suy ra $x = 2 \cdot 3 = 6$; $\ y = 3 \cdot 3 = 9$; $\ z = 4 \cdot 3 = 12$.
?? Số học sinh ba lớp 7A, 7B, 7C tỉ lệ với $8; 9; 10$. Biết lớp 7C nhiều hơn lớp 7A là 8 học sinh. Tính số học sinh mỗi lớp.
=> Gọi số học sinh ba lớp 7A, 7B, 7C lần lượt là $a, b, c$ ($a, b, c \in \mathbb{N}^*$).
=> Theo đề bài: $\dfrac{a}{8} = \dfrac{b}{9} = \dfrac{c}{10}$ và $c - a = 8$.
=> Áp dụng tính chất dãy tỉ số bằng nhau: $\dfrac{a}{8} = \dfrac{b}{9} = \dfrac{c}{10} = \dfrac{c - a}{10 - 8} = \dfrac{8}{2} = 4$.
=> Suy ra $a = 8 \cdot 4 = 32$; $b = 9 \cdot 4 = 36$; $c = 10 \cdot 4 = 40$.
=> Vậy lớp 7A có 32 học sinh, lớp 7B có 36 học sinh, lớp 7C có 40 học sinh.
?? Tìm $x, y$ biết $\dfrac{x}{2} = \dfrac{y}{5}$ và $x \cdot y = 40$.
=> Đặt $\dfrac{x}{2} = \dfrac{y}{5} = k \Rightarrow x = 2k,\ y = 5k$.
=> Thay vào $x \cdot y = 40$: $(2k)(5k) = 40 \Rightarrow 10k^2 = 40 \Rightarrow k^2 = 4 \Rightarrow k = 2$ hoặc $k = -2$.
=> Với $k = 2$: $x = 4,\ y = 10$.
=> Với $k = -2$: $x = -4,\ y = -10$.
### 3. Lỗi hay gặp
x Viết sai phép nhân: $\dfrac{x}{2} = \dfrac{y}{5} = \dfrac{x \cdot y}{2 \cdot 5}$. <b>Sai hoàn toàn!</b> Tính chất dãy tỉ số bằng nhau chỉ áp dụng cho phép <b>cộng</b> và <b>trừ</b>, không áp dụng cho phép nhân.
x Dấu ở tử và mẫu không tương ứng: ví dụ tử lấy $a - c$ nhưng mẫu lại lấy $b + d$. Tử cộng/trừ thế nào thì mẫu phải cộng/trừ y hệt như vậy.
x Khi giải $k^2 = 4$ lại chỉ lấy $k = 2$ mà quên nghiệm âm $k = -2$.
### 4. Mẹo nhớ
> <b>"Tử sao, mẫu vậy"</b>: tử lấy $x - y + 2z$ thì mẫu tương ứng lấy đúng $a - b + 2c$.
> Gặp tổng/hiệu → dùng ngay tính chất dãy tỉ số; gặp tích hoặc bình phương → đặt $= k$ rồi thế vào.

## Bài 22. Đại lượng tỉ lệ thuận
### 1. Lý thuyết trọng tâm
! <b>Định nghĩa:</b> Nếu đại lượng $y$ liên hệ với đại lượng $x$ theo công thức $y = k \cdot x$ (với $k$ là hằng số khác 0) thì ta nói $y$ <b>tỉ lệ thuận</b> với $x$ theo <b>hệ số tỉ lệ</b> $k$.
- <b>Chú ý quan trọng:</b> Nếu $y$ tỉ lệ thuận với $x$ theo hệ số tỉ lệ $k$ thì $x$ cũng tỉ lệ thuận với $y$ theo hệ số tỉ lệ $\dfrac{1}{k}$ (vì $y = kx \Rightarrow x = \dfrac{1}{k} y$).
! <b>Tính chất của hai đại lượng tỉ lệ thuận:</b> Nếu $y$ và $x$ tỉ lệ thuận với nhau ($y = kx$) thì:
- <b>Tính chất 1:</b> Tỉ số hai giá trị tương ứng của chúng luôn không đổi (bằng hệ số tỉ lệ): $\dfrac{y_1}{x_1} = \dfrac{y_2}{x_2} = \dfrac{y_3}{x_3} = \ldots = k$.
- <b>Tính chất 2:</b> Tỉ số hai giá trị bất kì của đại lượng này bằng tỉ số hai giá trị tương ứng của đại lượng kia: $\dfrac{x_1}{x_2} = \dfrac{y_1}{y_2}$; $\quad \dfrac{x_1}{x_3} = \dfrac{y_1}{y_3}$; $\ldots$
- <b>Các cặp đại lượng tỉ lệ thuận thường gặp trong thực tế:</b>
| Đại lượng 1 | Đại lượng 2 | Điều kiện cố định |
| Quãng đường $s$ | Thời gian $t$ | Vận tốc $v$ không đổi ($s = v \cdot t$) |
| Khối lượng $m$ | Thể tích $V$ | Cùng một chất, khối lượng riêng $D$ không đổi ($m = D \cdot V$) |
| Chu vi hình vuông $C$ | Độ dài cạnh $a$ | Luôn có $C = 4a$ |
| Số tiền mua hàng | Số lượng sản phẩm | Đơn giá không đổi |
- <b>Cách giải bài toán tỉ lệ thuận:</b> Xác định hai đại lượng tỉ lệ thuận → lập tỉ lệ thức (hoặc dãy tỉ số bằng nhau) → áp dụng tính chất tỉ lệ thức / dãy tỉ số bằng nhau để tìm ẩn.
### 2. Ví dụ minh hoạ
?? Cho biết hai đại lượng $x$ và $y$ tỉ lệ thuận với nhau và khi $x = 4$ thì $y = -12$.
a) Tìm hệ số tỉ lệ $k$ của $y$ đối với $x$ và viết công thức biểu diễn $y$ theo $x$.
b) Tính giá trị của $y$ khi $x = -5$ và tính giá trị của $x$ khi $y = 24$.
=> a) Vì $y$ tỉ lệ thuận với $x$ nên $y = kx$. Thay $x = 4$, $y = -12$ vào ta được: $-12 = k \cdot 4 \Rightarrow k = -3$.
=> Vậy hệ số tỉ lệ $k = -3$ và công thức là $y = -3x$.
=> b) Khi $x = -5$: $y = (-3) \cdot (-5) = 15$.
=> Khi $y = 24$: $24 = -3x \Rightarrow x = 24 : (-3) = -8$.
?? Hai thanh chì có thể tích lần lượt là $12\text{ cm}^3$ và $17\text{ cm}^3$. Hỏi mỗi thanh nặng bao nhiêu gam, biết thanh thứ hai nặng hơn thanh thứ nhất $56{,}5\text{ g}$?
=> Gọi khối lượng hai thanh chì lần lượt là $m_1, m_2$ (gam, $m_1, m_2 > 0$).
=> Vì cùng bằng chì nên khối lượng và thể tích là hai đại lượng tỉ lệ thuận: $\dfrac{m_1}{12} = \dfrac{m_2}{17}$.
=> Theo đề bài $m_2 - m_1 = 56{,}5$. Áp dụng tính chất dãy tỉ số bằng nhau:
=> $\dfrac{m_1}{12} = \dfrac{m_2}{17} = \dfrac{m_2 - m_1}{17 - 12} = \dfrac{56{,}5}{5} = 11{,}3$.
=> Suy ra $m_1 = 12 \cdot 11{,}3 = 135{,}6\text{ g}$ và $m_2 = 17 \cdot 11{,}3 = 192{,}1\text{ g}$.
?? Chia số 156 thành ba phần tỉ lệ thuận với $3; 4; 6$.
=> Gọi ba phần lần lượt là $x, y, z$. Ta có $\dfrac{x}{3} = \dfrac{y}{4} = \dfrac{z}{6}$ và $x + y + z = 156$.
=> Áp dụng tính chất dãy tỉ số bằng nhau: $\dfrac{x}{3} = \dfrac{y}{4} = \dfrac{z}{6} = \dfrac{x + y + z}{3 + 4 + 6} = \dfrac{156}{13} = 12$.
=> Vậy $x = 3 \cdot 12 = 36$; $y = 4 \cdot 12 = 48$; $z = 6 \cdot 12 = 72$.
### 3. Lỗi hay gặp
x Nhầm hệ số tỉ lệ của $y$ đối với $x$ với hệ số tỉ lệ của $x$ đối với $y$: nếu $y = 3x$ thì $y$ tỉ lệ thuận với $x$ theo hệ số $3$, còn $x$ tỉ lệ thuận với $y$ theo hệ số $\dfrac{1}{3}$ (không phải $3$).
x Nghĩ rằng hai đại lượng "cùng tăng" thì chắc chắn tỉ lệ thuận. Sai! Ví dụ diện tích hình vuông $S = a^2$: khi $a$ tăng gấp 2 thì $S$ tăng gấp 4, không tỉ lệ thuận với $a$.
x Lập tỉ lệ thức sai thứ tự tương ứng giữa hai đại lượng.
### 4. Mẹo nhớ
> <b>Tỉ lệ thuận</b>: công thức $y = kx$ → "<b>thương không đổi</b>" ($\dfrac{y}{x} = k$). Đại lượng này tăng (hoặc giảm) bao nhiêu lần thì đại lượng kia tăng (hoặc giảm) <b>bấy nhiêu lần</b>.
> Hỏi "hệ số tỉ lệ của $y$ đối với $x$" → cứ viết $y = k \cdot x$ rồi lấy $k = \dfrac{y}{x}$ (chữ đứng trước chia chữ đứng sau).

## Bài 23. Đại lượng tỉ lệ nghịch
### 1. Lý thuyết trọng tâm
! <b>Định nghĩa:</b> Nếu đại lượng $y$ liên hệ với đại lượng $x$ theo công thức $y = \dfrac{a}{x}$ hay $x \cdot y = a$ (với $a$ là hằng số khác 0) thì ta nói $y$ <b>tỉ lệ nghịch</b> với $x$ theo <b>hệ số tỉ lệ</b> $a$.
- <b>Chú ý:</b> Nếu $y$ tỉ lệ nghịch với $x$ theo hệ số tỉ lệ $a$ thì $x$ cũng tỉ lệ nghịch với $y$ theo <b>cùng hệ số tỉ lệ</b> $a$ (vì $x \cdot y = a \Rightarrow x = \dfrac{a}{y}$).
! <b>Tính chất của hai đại lượng tỉ lệ nghịch:</b> Nếu $y$ và $x$ tỉ lệ nghịch với nhau ($xy = a$) thì:
- <b>Tính chất 1:</b> Tích hai giá trị tương ứng của chúng luôn không đổi (bằng hệ số tỉ lệ): $x_1 y_1 = x_2 y_2 = x_3 y_3 = \ldots = a$.
- <b>Tính chất 2:</b> Tỉ số hai giá trị bất kì của đại lượng này bằng <b>nghịch đảo</b> của tỉ số hai giá trị tương ứng của đại lượng kia: $\dfrac{x_1}{x_2} = \dfrac{y_2}{y_1}$; $\quad \dfrac{x_1}{x_3} = \dfrac{y_3}{y_1}$; $\ldots$
- <b>So sánh tỉ lệ thuận và tỉ lệ nghịch:</b>
| Đặc điểm | Tỉ lệ thuận | Tỉ lệ nghịch |
| Công thức | $y = k \cdot x$ ($k \ne 0$) | $x \cdot y = a$ hay $y = \dfrac{a}{x}$ ($a \ne 0$) |
| Hệ số khi đổi vai trò $x, y$ | $\dfrac{1}{k}$ | Giữ nguyên là $a$ |
| Đại lượng không đổi | Thương: $\dfrac{y_1}{x_1} = \dfrac{y_2}{x_2} = k$ | Tích: $x_1 y_1 = x_2 y_2 = a$ |
| Tỉ số hai giá trị | $\dfrac{x_1}{x_2} = \dfrac{y_1}{y_2}$ (thuận chiều) | $\dfrac{x_1}{x_2} = \dfrac{y_2}{y_1}$ (ngược chiều) |
- <b>Mẹo chia tỉ lệ nghịch:</b> Chia một số thành các phần tỉ lệ nghịch với $m, n, p$ chính là chia tỉ lệ thuận với $\dfrac{1}{m}, \dfrac{1}{n}, \dfrac{1}{p}$, tức là: $mx = ny = pz \Leftrightarrow \dfrac{x}{\frac{1}{m}} = \dfrac{y}{\frac{1}{n}} = \dfrac{z}{\frac{1}{p}}$.
### 2. Ví dụ minh hoạ
?? Cho biết $x$ và $y$ là hai đại lượng tỉ lệ nghịch và khi $x = 6$ thì $y = -4$.
a) Tìm hệ số tỉ lệ $a$ và biểu diễn $y$ theo $x$.
b) Tính giá trị của $y$ khi $x = 8$ và $x = -3$.
=> a) Vì $x$ và $y$ tỉ lệ nghịch nên $a = x \cdot y = 6 \cdot (-4) = -24$.
=> Công thức biểu diễn $y$ theo $x$ là: $y = \dfrac{-24}{x}$.
=> b) Khi $x = 8$: $y = \dfrac{-24}{8} = -3$.
=> Khi $x = -3$: $y = \dfrac{-24}{-3} = 8$.
?? Một ô tô đi từ A đến B với vận tốc $50\text{ km/h}$ thì hết $3\text{ giờ}$. Hỏi nếu ô tô đó đi từ A đến B với vận tốc $60\text{ km/h}$ thì hết bao nhiêu thời gian?
=> Gọi thời gian ô tô đi với vận tốc $60\text{ km/h}$ là $t$ (giờ, $t > 0$).
=> Trên cùng một quãng đường AB, vận tốc và thời gian là hai đại lượng tỉ lệ nghịch, nên:
=> $60 \cdot t = 50 \cdot 3 \Rightarrow 60t = 150 \Rightarrow t = \dfrac{150}{60} = 2{,}5$ (giờ).
=> Vậy ô tô đi hết $2{,}5\text{ giờ}$ (tức 2 giờ 30 phút).
?? Để hoàn thành một công việc trong 12 ngày cần 15 công nhân (năng suất như nhau). Muốn hoàn thành công việc đó sớm hơn 3 ngày thì cần tăng thêm bao nhiêu công nhân?
=> Hoàn thành sớm hơn 3 ngày nghĩa là làm trong $12 - 3 = 9$ (ngày).
=> Gọi tổng số công nhân cần để làm xong trong 9 ngày là $x$ ($x \in \mathbb{N}^*$).
=> Với cùng một công việc và năng suất như nhau, số công nhân và số ngày làm là hai đại lượng tỉ lệ nghịch:
=> $9 \cdot x = 12 \cdot 15 \Rightarrow 9x = 180 \Rightarrow x = 20$ (công nhân).
=> Số công nhân cần tăng thêm là: $20 - 15 = 5$ (công nhân).
?? Ba đội máy cày cày ba cánh đồng cùng diện tích. Đội thứ nhất hoàn thành trong 4 ngày, đội thứ hai trong 6 ngày, đội thứ ba trong 8 ngày. Biết tổng số máy cày của cả ba đội là 26 máy (năng suất mỗi máy như nhau). Tính số máy cày của mỗi đội.
=> Gọi số máy cày của ba đội lần lượt là $x, y, z$ ($x, y, z \in \mathbb{N}^*$). Ta có $x + y + z = 26$.
=> Vì diện tích ba cánh đồng bằng nhau nên số máy và số ngày hoàn thành tỉ lệ nghịch với nhau:
=> $4x = 6y = 8z$. Chia cả ba vế cho $\text{BCNN}(4; 6; 8) = 24$, ta được: $\dfrac{x}{6} = \dfrac{y}{4} = \dfrac{z}{3}$.
=> Áp dụng tính chất dãy tỉ số bằng nhau: $\dfrac{x}{6} = \dfrac{y}{4} = \dfrac{z}{3} = \dfrac{x + y + z}{6 + 4 + 3} = \dfrac{26}{13} = 2$.
=> Vậy $x = 6 \cdot 2 = 12$ máy; $y = 4 \cdot 2 = 8$ máy; $z = 3 \cdot 2 = 6$ máy.
### 3. Lỗi hay gặp
x Nhầm bài toán tỉ lệ nghịch sang tỉ lệ thuận: ví dụ thấy 15 công nhân làm 12 ngày, lại lấy $x = \dfrac{15 \cdot 9}{12}$ (sai vì càng ít ngày càng phải <b>nhiều</b> công nhân hơn).
x Quên trả lời đúng câu hỏi của đề: bài hỏi "cần <b>tăng thêm</b> bao nhiêu công nhân" nhưng lại kết luận tổng số 20 công nhân mà quên trừ đi 15.
x Khi đổi $4x = 6y = 8z$ sang dãy tỉ số bằng nhau lại viết nhầm $\dfrac{x}{4} = \dfrac{y}{6} = \dfrac{z}{8}$. Đúng phải chia cho $\text{BCNN}(4; 6; 8) = 24$ để được $\dfrac{x}{6} = \dfrac{y}{4} = \dfrac{z}{3}$.
### 4. Mẹo nhớ
> <b>Tỉ lệ nghịch</b>: công thức $x \cdot y = a$ → "<b>tích không đổi</b>". Đại lượng này tăng bao nhiêu lần thì đại lượng kia giảm <b>bấy nhiêu lần</b>.
> Gặp $ax = by = cz$: chia tất cả cho $\text{BCNN}(a, b, c)$ là ra ngay dãy tỉ số bằng nhau có mẫu nguyên, tính cực nhanh và đỡ nhầm phân số!
`});
