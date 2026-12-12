// 개업 준비물 목록. 숫자·글자는 이 파일만 고치면 됩니다.
// f: 해당 업종(띄어쓰기로 구분). 없으면 모든 업종.
// link: 제휴 링크. 비어 있으면 "링크 준비 중"으로 보입니다.
// q: 쿠팡 검색어(링크가 가리키는 검색 결과). 검색어를 바꾸면 링크도 새로 발급해야 합니다.
// ref: true 이면 링크 대신 "상담 연결" (포스기·CCTV 같은 소개 품목)

const 설정 = {
  이름: "개업준비물",            // 임시 이름
  한줄: "업종만 고르면, 오픈 전에 사야 할 것이 한눈에",
  상담전화: "010-6481-0856",
  견적주소: "https://soopinterior.github.io/"
};

const 업종 = [
  { k: "chicken", n: "치킨집" },
  { k: "korean", n: "한식당" },
  { k: "bbq", n: "고깃집" },
  { k: "pub", n: "주점·호프" },
  { k: "sushi", n: "스시·일식" },
  { k: "chinese", n: "중식당" },
  { k: "bunsik", n: "분식" },
  { k: "western", n: "피자·양식" },
  { k: "cafe", n: "카페·디저트" },
  { k: "delivery", n: "배달 전문" }
];

const 분류 = [
  { k: "dish", n: "그릇·접시", items: [
    { n: "원형 접시 (대·중·소)", d: "메인 요리용. 좌석 수의 1.5배", f: "chicken korean bbq pub sushi chinese bunsik western cafe", q: "업소용 원형 접시", link: "https://link.coupang.com/a/jpZinN79RQ" },
    { n: "앞접시", d: "좌석 수의 2배", f: "chicken korean bbq pub sushi chinese bunsik western", q: "업소용 앞접시", link: "https://link.coupang.com/a/jpZis9vpMO" },
    { n: "찬기·소스 종지", d: "반찬, 양념, 소스용", f: "chicken korean bbq pub sushi chinese bunsik western", q: "업소용 찬기 종지", link: "https://link.coupang.com/a/jpZiyyqOqa" },
    { n: "밥공기·국그릇", d: "스텐 또는 도자기", f: "korean bbq bunsik chinese", q: "업소용 스텐 밥공기", link: "https://link.coupang.com/a/jpZiNkkgTs" },
    { n: "뚝배기·돌솥", d: "받침 포함", f: "korean bbq", q: "업소용 뚝배기", link: "https://link.coupang.com/a/jpZiTNptGC" },
    { n: "면기·짬뽕기", d: "국물 면 요리용", f: "chinese bunsik korean sushi", q: "업소용 면기", link: "https://link.coupang.com/a/jpZiZjr7qm" },
    { n: "중화 접시·탕수육 접시", d: "타원 대접시", f: "chinese", q: "중화 접시", link: "https://link.coupang.com/a/jpZi4SClAO" },
    { n: "초밥 접시·나무 게타", d: "초밥 담음용", f: "sushi", q: "초밥 게타", link: "https://link.coupang.com/a/jpZja9jiV2" },
    { n: "사시미 접시", d: "긴 접시, 얼음 접시", f: "sushi pub", q: "업소용 사시미 접시", link: "https://link.coupang.com/a/jpZjgI30do" },
    { n: "간장 종지·와사비 접시", d: "", f: "sushi", q: "간장 종지", link: "https://link.coupang.com/a/jpZjlQRmLY" },
    { n: "치킨 바스켓·유산지", d: "홀 손님용 담음", f: "chicken pub", q: "치킨 바스켓", link: "https://link.coupang.com/a/jpZjrniYLs" },
    { n: "안주 접시·나무 플레이트", d: "마른안주, 모둠 안주용", f: "pub chicken", q: "나무 플레이트 도마", link: "https://link.coupang.com/a/jpZjwBbia4" },
    { n: "철판·스테이크 플레이트", d: "나무 받침 포함", f: "western bbq pub", q: "스테이크 철판", link: "https://link.coupang.com/a/jpZjCvlPYi" },
    { n: "파스타 볼·샐러드 볼", d: "", f: "western cafe", q: "파스타 볼", link: "https://link.coupang.com/a/jpZjIn1gzY" },
    { n: "피자 팬·피자 플레이트", d: "", f: "western", q: "피자 팬", link: "https://link.coupang.com/a/jpZjNIn6oC" },
    { n: "멜라민 분식 그릇", d: "떡볶이, 순대, 튀김 접시", f: "bunsik", q: "업소용 멜라민 분식 그릇", link: "https://link.coupang.com/a/jpZjTs1ETk" },
    { n: "디저트 접시·케이크 스탠드", d: "", f: "cafe", q: "케이크 스탠드", link: "https://link.coupang.com/a/jpZjYRj0z6" },
    { n: "쟁반·서빙 트레이", d: "미끄럼 방지형", f: "chicken korean bbq pub sushi chinese bunsik western cafe", q: "논슬립 쟁반", link: "https://link.coupang.com/a/jpZj35cjZI" }
  ]},
  { k: "cup", n: "컵·잔·수저", items: [
    { n: "물컵", d: "좌석 수의 2배", f: "chicken korean bbq pub sushi chinese bunsik western", q: "업소용 물컵", link: "https://link.coupang.com/a/jpZj9wLekS" },
    { n: "물병", d: "테이블 수만큼", f: "chicken korean bbq pub sushi chinese bunsik western", q: "업소용 물병", link: "https://link.coupang.com/a/jpZkeLquse" },
    { n: "수저·젓가락", d: "좌석 수의 3배", f: "chicken korean bbq pub sushi chinese bunsik western", q: "업소용 수저 젓가락", link: "https://link.coupang.com/a/jpZkkkoe1Q" },
    { n: "포크·나이프·스푼", d: "", f: "western cafe chicken", q: "업소용 커트러리", link: "https://link.coupang.com/a/jpZkpGuVdk" },
    { n: "수저통·수저받침", d: "", f: "chicken korean bbq pub sushi chinese bunsik western", q: "업소용 수저통", link: "https://link.coupang.com/a/jpZkveYzZY" },
    { n: "생맥주잔 500cc·피처", d: "", f: "chicken pub bbq", q: "생맥주잔 500cc", link: "https://link.coupang.com/a/jpZkCgpfwX" },
    { n: "소주잔·맥주잔", d: "주류 도매상 제공 여부 먼저 확인", f: "chicken korean bbq pub sushi chinese bunsik", q: "소주잔 맥주잔", link: "https://link.coupang.com/a/jpZkHDVVmK" },
    { n: "하이볼잔·칵테일잔", d: "", f: "pub sushi western", q: "하이볼잔", link: "https://link.coupang.com/a/jpZkMTDcGq" },
    { n: "와인잔", d: "", f: "western pub", q: "업소용 와인잔", link: "https://link.coupang.com/a/jpZkSz3C6S" },
    { n: "사케잔·도쿠리", d: "", f: "sushi pub", q: "도쿠리 사케잔 세트", link: "https://link.coupang.com/a/jpZkXYq6kS" },
    { n: "찻잔·녹차잔", d: "", f: "sushi chinese", q: "업소용 찻잔", link: "https://link.coupang.com/a/jpZk4bUmYu" },
    { n: "머그컵·유리잔", d: "매장용", f: "cafe", q: "카페 머그컵", link: "https://link.coupang.com/a/jpZk9QsYCa" },
    { n: "티스푼·머들러", d: "", f: "cafe", q: "티스푼", link: "https://link.coupang.com/a/jpZlpkaLoj" }
  ]},
  { k: "tool", n: "조리도구", items: [
    { n: "칼·도마 세트", d: "육류, 채소, 생선용 색깔 구분", q: "업소용 도마", link: "https://link.coupang.com/a/jpZluQ6r6G" },
    { n: "냄비·솥·육수통", d: "" , f: "chicken korean bbq pub sushi chinese bunsik western delivery", q: "업소용 육수통", link: "https://link.coupang.com/a/jpZlBau2Tc" },
    { n: "프라이팬", d: "", f: "chicken korean bbq pub sushi bunsik western cafe delivery", q: "업소용 프라이팬", link: "https://link.coupang.com/a/jpZlG3hQCy" },
    { n: "중화 웍·중화 국자", d: "", f: "chinese", q: "중화 웍", link: "https://link.coupang.com/a/jpZlMUY7Mq" },
    { n: "국자·집게·뒤집개", d: "", q: "업소용 국자", link: "https://link.coupang.com/a/jpZlSzqmiq" },
    { n: "스텐 바트·밧드", d: "재료 정리, 소분용", q: "스텐 밧드", link: "https://link.coupang.com/a/jpZlYIXuHA" },
    { n: "믹싱볼·채반", d: "", q: "업소용 믹싱볼", link: "https://link.coupang.com/a/jpZl4fftYW" },
    { n: "저울·계량컵·계량스푼", d: "", q: "주방 전자저울", link: "https://link.coupang.com/a/jpZl9qQ0l2" },
    { n: "온도계·타이머", d: "튀김 온도, 조리 시간 관리", q: "조리용 온도계", link: "https://link.coupang.com/a/jpZmfNvxqC" },
    { n: "튀김망·기름 거름망", d: "", f: "chicken pub bunsik sushi chinese delivery", q: "튀김망", link: "https://link.coupang.com/a/jpZmlcJN2O" },
    { n: "파우더 통·반죽 통", d: "염지, 반죽용", f: "chicken delivery", q: "업소용 반죽통", link: "https://link.coupang.com/a/jpZmqA7hgO" },
    { n: "사시미칼·샤리통·초밥틀", d: "", f: "sushi", q: "사시미칼", link: "https://link.coupang.com/a/jpZmv5Vqdo" },
    { n: "고기 집게·가위", d: "테이블 수의 2배", f: "bbq korean", q: "고기 집게 가위", link: "https://link.coupang.com/a/jpZmBqahB6" },
    { n: "불판·석쇠", d: "여분 포함", f: "bbq", q: "고기 불판", link: "https://link.coupang.com/a/jpZmGGAZci" },
    { n: "피자 커터·피자삽", d: "", f: "western", q: "피자 커터", link: "https://link.coupang.com/a/jpZmL8nDY4" },
    { n: "떡볶이 팬·어묵 꼬치·튀김 집게", d: "", f: "bunsik", q: "떡볶이 팬", link: "https://link.coupang.com/a/jpZmRwl8Xk" },
    { n: "탬퍼·스팀피처·샷잔", d: "", f: "cafe", q: "스팀피처", link: "https://link.coupang.com/a/jpZmWWxjeC" },
    { n: "소스통·소스 디스펜서", d: "", q: "소스 디스펜서", link: "https://link.coupang.com/a/jpZm3g6x7Q" },
    { n: "밀폐용기·식재료 보관통", d: "날짜 라벨과 함께", q: "업소용 밀폐용기", link: "https://link.coupang.com/a/jpZm8ElCPA" }
  ]},
  { k: "machine", n: "주방기기", items: [
    { n: "업소용 냉장·냉동고", d: "45박스 기준. 중고도 많이 씀", q: "업소용 냉장고 45박스", link: "https://link.coupang.com/a/jpZnejMiIe" },
    { n: "테이블 냉장고", d: "작업대 겸용", q: "업소용 테이블 냉장고", link: "https://link.coupang.com/a/jpZnjyqhYO" },
    { n: "튀김기", d: "가스식 또는 전기식", f: "chicken pub bunsik delivery", q: "업소용 튀김기", link: "https://link.coupang.com/a/jpZnpPEbZI" },
    { n: "가스레인지·간택기", d: "", f: "chicken korean bbq pub sushi bunsik western delivery", q: "업소용 가스레인지 간택기", link: "https://link.coupang.com/a/jpZnwgVHJA" },
    { n: "중화 레인지", d: "", f: "chinese", q: "업소용 중화 레인지", link: "https://link.coupang.com/a/jpZnBHTOIC" },
    { n: "식기세척기", d: "렌탈도 가능", f: "chicken korean bbq pub sushi chinese bunsik western cafe", q: "업소용 식기세척기", link: "https://link.coupang.com/a/jpZnGQC6cC" },
    { n: "제빙기", d: "렌탈도 가능", f: "chicken pub cafe sushi western", q: "업소용 제빙기", link: "https://link.coupang.com/a/jpZnMqVITk" },
    { n: "업소용 밥솥·보온밥통", d: "", f: "korean bbq sushi bunsik chinese delivery", q: "업소용 밥솥", link: "https://link.coupang.com/a/jpZnSE5yUK" },
    { n: "주류 쇼케이스 냉장고", d: "주류 도매상 대여 여부 먼저 확인", f: "chicken korean bbq pub sushi chinese bunsik western", q: "업소용 주류 쇼케이스 냉장고", link: "https://link.coupang.com/a/jpZnX6QWQK" },
    { n: "생맥주 기기", d: "보통 주류 도매상이 설치해 줌", f: "chicken pub", q: "생맥주 디스펜서", link: "https://link.coupang.com/a/jpZn3pgQlo" },
    { n: "치킨 보온고·온장고", d: "", f: "chicken delivery", q: "업소용 온장고", link: "https://link.coupang.com/a/jpZohnwKDQ" },
    { n: "네타 쇼케이스", d: "카운터석용 냉장 진열", f: "sushi", q: "초밥 쇼케이스 냉장고", link: "https://link.coupang.com/a/jpZomT8ADJ" },
    { n: "로스터·숯불 화로", d: "", f: "bbq", q: "고기 로스터 불판", link: "https://link.coupang.com/a/jpZosaC8Um" },
    { n: "피자 오븐·도우 프레스", d: "", f: "western", q: "업소용 피자 오븐", link: "https://link.coupang.com/a/jpZoxL397k" },
    { n: "에스프레소 머신·그라인더", d: "", f: "cafe", q: "업소용 에스프레소 머신", link: "https://link.coupang.com/a/jpZoDARBh6" },
    { n: "블렌더·온수기", d: "", f: "cafe", q: "업소용 블렌더", link: "https://link.coupang.com/a/jpZoKgl2gS" },
    { n: "디저트 쇼케이스", d: "", f: "cafe", q: "업소용 디저트 쇼케이스", link: "https://link.coupang.com/a/jpZoPs5Xae" },
    { n: "전자레인지", d: "", q: "업소용 전자레인지", link: "https://link.coupang.com/a/jpZoU4fne8" },
    { n: "작업대·선반·싱크대", d: "스텐 맞춤 또는 기성품", q: "업소용 작업대", link: "https://link.coupang.com/a/jpZo0lBZKK" }
  ]},
  { k: "pack", n: "포장·배달용기", items: [
    { n: "치킨 박스·속지", d: "한 마리, 두 마리, 손잡이형", f: "chicken delivery", q: "치킨 박스", link: "https://link.coupang.com/a/jpZo5IJHkO" },
    { n: "치킨무 용기·소스컵", d: "", f: "chicken delivery", q: "소스컵 용기", link: "https://link.coupang.com/a/jpZpa7ICpo" },
    { n: "탕·찜·죽 용기", d: "", f: "korean chinese bunsik delivery bbq", q: "탕 용기 포장", link: "https://link.coupang.com/a/jpZpgQkJpc" },
    { n: "도시락·덮밥 용기", d: "", f: "korean bbq sushi delivery", q: "도시락 용기", link: "https://link.coupang.com/a/jpZpmWH1Nc" },
    { n: "반찬 용기", d: "", f: "korean bbq delivery", q: "반찬 포장 용기", link: "https://link.coupang.com/a/jpZptozIwS" },
    { n: "초밥 포장 용기", d: "", f: "sushi", q: "초밥 포장 용기", link: "https://link.coupang.com/a/jpZpANUxFI" },
    { n: "중화 용기 (짬짜면, 탕수육)", d: "", f: "chinese", q: "중화 포장 용기", link: "https://link.coupang.com/a/jpZpFQWfsq" },
    { n: "피자 박스·삼발이", d: "", f: "western delivery", q: "피자 박스", link: "https://link.coupang.com/a/jpZpLjEPaC" },
    { n: "떡볶이·튀김 포장 용기", d: "", f: "bunsik delivery", q: "떡볶이 포장 용기", link: "https://link.coupang.com/a/jpZpQM84JM" },
    { n: "실링기·실링 필름", d: "국물 새지 않게", f: "korean chinese bunsik delivery chicken", q: "실링기", link: "https://link.coupang.com/a/jpZpWD4EYC" },
    { n: "테이크아웃 컵·뚜껑·홀더·캐리어", d: "", f: "cafe", q: "테이크아웃 컵", link: "https://link.coupang.com/a/jpZp2naQHk" },
    { n: "디저트 박스·케이크 상자", d: "", f: "cafe", q: "케이크 상자", link: "https://link.coupang.com/a/jpZp8bMM0W" },
    { n: "빨대·컵 스티커", d: "", f: "cafe", q: "카페 빨대", link: "https://link.coupang.com/a/jpZqeer1Rk" },
    { n: "일회용 수저 세트", d: "수저, 젓가락, 물티슈 묶음" , f: "chicken korean bbq pub sushi chinese bunsik western delivery", q: "일회용 수저 세트", link: "https://link.coupang.com/a/jpZqjySn7c" },
    { n: "배달 봉투·비닐봉투", d: "", q: "배달 비닐봉투", link: "https://link.coupang.com/a/jpZqo7Ve9Y" },
    { n: "배달 스티커·안심 스티커", d: "" , f: "chicken korean bbq sushi chinese bunsik western delivery", q: "배달 안심 스티커", link: "https://link.coupang.com/a/jpZqupulgq" },
    { n: "랩·호일·위생백", d: "", q: "업소용 랩", link: "https://link.coupang.com/a/jpZqz02JA4" }
  ]},
  { k: "wear", n: "유니폼·작업복", items: [
    { n: "앞치마", d: "직원 수의 2배", q: "업소용 앞치마", link: "https://link.coupang.com/a/jpZqGlffO0" },
    { n: "조리복 상의", d: "", f: "chicken korean bbq pub sushi chinese bunsik western delivery", q: "업소용 조리복 상의", link: "https://link.coupang.com/a/jpZqNKtYGW" },
    { n: "조리모·위생모", d: "", q: "조리모", link: "https://link.coupang.com/a/jpZqUdoXtI" },
    { n: "두건·머릿수건", d: "", q: "주방 두건", link: "https://link.coupang.com/a/jpZq0BWAbQ" },
    { n: "홀 유니폼 티셔츠", d: "가게 이름 인쇄", f: "chicken korean bbq pub sushi chinese bunsik western cafe", q: "단체 유니폼 티셔츠", link: "https://link.coupang.com/a/jpZreXxrP2" },
    { n: "이타마에 복·하치마키", d: "", f: "sushi", q: "일식 조리복", link: "https://link.coupang.com/a/jpZrkUbggC" },
    { n: "미끄럼 방지 주방화", d: "", q: "업소용 미끄럼 방지 주방화", link: "https://link.coupang.com/a/jpZrqyHCjQ" },
    { n: "방수 앞치마·장화", d: "설거지, 주방 청소용", q: "방수 앞치마", link: "https://link.coupang.com/a/jpZrvVbZUi" },
    { n: "위생 장갑·고무장갑", d: "", q: "업소용 위생장갑", link: "https://link.coupang.com/a/jpZrBsP79w" },
    { n: "내열 장갑·토시", d: "", f: "chicken bbq chinese bunsik western pub delivery", q: "내열 장갑", link: "https://link.coupang.com/a/jpZrHFg6xM" },
    { n: "명찰", d: "", q: "직원 명찰", link: "https://link.coupang.com/a/jpZrMYQFps" }
  ]},
  { k: "clean", n: "위생·청소", items: [
    { n: "주방 세제·세척기 세제", d: "", q: "업소용 주방세제", link: "https://link.coupang.com/a/jpZrSpMwN2" },
    { n: "수세미·행주", d: "", q: "업소용 행주", link: "https://link.coupang.com/a/jpZrX1Ltqn" },
    { n: "살균소독제·락스", d: "", q: "업소용 살균소독제", link: "https://link.coupang.com/a/jpZr361D8S" },
    { n: "손 세정제·디스펜서", d: "", q: "손세정제 디스펜서", link: "https://link.coupang.com/a/jpZr9GDHrM" },
    { n: "핸드타월·디스펜서", d: "", q: "핸드타월 디스펜서", link: "https://link.coupang.com/a/jpZsfTgaHc" },
    { n: "기름때 제거제", d: "후드, 튀김기 주변", f: "chicken bbq chinese bunsik pub delivery", q: "업소용 기름때 제거제", link: "https://link.coupang.com/a/jpZslfKyhE" },
    { n: "음식물 쓰레기통·분리수거함", d: "", q: "업소용 음식물 쓰레기통", link: "https://link.coupang.com/a/jpZsqBh2c0" },
    { n: "밀대·빗자루·청소도구", d: "", q: "업소용 밀대 걸레", link: "https://link.coupang.com/a/jpZsv7DxVA" },
    { n: "쓰레기봉투·음식물 봉투", d: "지역 종량제 봉투는 동네에서 구매", q: "업소용 비닐봉투 대형", link: "https://link.coupang.com/a/jpZsBt1Pe8" },
    { n: "해충 퇴치기·포충등", d: "", q: "업소용 포충기", link: "https://link.coupang.com/a/jpZsGYzlNk" },
    { n: "화장실 용품", d: "휴지, 방향제, 변기 세정제", q: "점보롤 화장지", link: "https://link.coupang.com/a/jpZsMqBl7I" },
    { n: "테이블 소독 스프레이", d: "", f: "chicken korean bbq pub sushi chinese bunsik western cafe", q: "테이블 소독 스프레이", link: "https://link.coupang.com/a/jpZsRERmWi" }
  ]},
  { k: "hall", n: "홀 비품", items: [
    { n: "냅킨·냅킨통", d: "", f: "chicken korean bbq pub sushi chinese bunsik western cafe", q: "업소용 냅킨", link: "https://link.coupang.com/a/jpZsXeflym" },
    { n: "물티슈", d: "가게 이름 인쇄 가능", f: "chicken korean bbq pub sushi chinese bunsik western cafe", q: "업소용 물티슈", link: "https://link.coupang.com/a/jpZs2xSK6u" },
    { n: "호출벨", d: "", f: "chicken korean bbq pub sushi chinese bunsik western", q: "식당 호출벨", link: "https://link.coupang.com/a/jpZs7XA6rA" },
    { n: "메뉴판·메뉴꽂이", d: "", f: "chicken korean bbq pub sushi chinese bunsik western cafe", q: "메뉴판", link: "https://link.coupang.com/a/jpZtdwxAaq" },
    { n: "테이블 번호표·진동벨", d: "", f: "chicken korean bbq pub sushi chinese bunsik western cafe", q: "진동벨", link: "https://link.coupang.com/a/jpZtiZsDts" },
    { n: "뼈통·잔반통", d: "", f: "chicken bbq korean pub", q: "식당 뼈통", link: "https://link.coupang.com/a/jpZtn7jwtg" },
    { n: "손님용 앞치마", d: "", f: "bbq korean chicken chinese", q: "식당 손님용 앞치마", link: "https://link.coupang.com/a/jpZttyB6w8" },
    { n: "휴대용 버너·부탄가스", d: "", f: "korean pub bbq", q: "업소용 휴대용 버너", link: "https://link.coupang.com/a/jpZty27nuS" },
    { n: "이쑤시개·양념통", d: "소금, 후추, 간장병", f: "chicken korean bbq pub sushi chinese bunsik western", q: "업소용 양념통", link: "https://link.coupang.com/a/jpZtEpj9Xg" },
    { n: "아기 의자", d: "", f: "korean bbq chinese western cafe chicken", q: "식당 아기 의자", link: "https://link.coupang.com/a/jpZtUAD4uq" },
    { n: "옷 바구니·옷걸이", d: "", f: "bbq korean pub sushi chicken", q: "식당 옷 바구니", link: "https://link.coupang.com/a/jpZtZ5FGPA" },
    { n: "우산꽂이·현관 매트", d: "", f: "chicken korean bbq pub sushi chinese bunsik western cafe", q: "업소용 우산꽂이", link: "https://link.coupang.com/a/jpZt5CJlXU" },
    { n: "매장 음악 스피커", d: "", f: "chicken korean bbq pub sushi chinese bunsik western cafe", q: "매장용 블루투스 스피커", link: "https://link.coupang.com/a/jpZuaT26wK" }
  ]},
  { k: "counter", n: "카운터·결제", items: [
    { n: "포스기·카드단말기", d: "업체 소개 가능", ref: true },
    { n: "테이블오더·키오스크", d: "업체 소개 가능", ref: true, f: "chicken korean bbq pub sushi chinese bunsik western cafe" },
    { n: "매장 인터넷·전화", d: "업체 소개 가능", ref: true },
    { n: "CCTV·보안", d: "업체 소개 가능", ref: true },
    { n: "영수증 용지·주문서", d: "", q: "포스 영수증 용지", link: "https://link.coupang.com/a/jpZugjldPo" },
    { n: "주문 접수 프린터", d: "배달앱 주문 출력용", f: "chicken korean bbq sushi chinese bunsik western delivery cafe", q: "주문서 프린터 영수증", link: "https://link.coupang.com/a/jpZulIjaai" },
    { n: "금전함·동전 트레이", d: "", f: "chicken korean bbq pub sushi chinese bunsik western cafe", q: "금전함", link: "https://link.coupang.com/a/jpZuq36YmW" },
    { n: "쿠폰·도장·명함", d: "", f: "chicken korean bbq pub sushi chinese bunsik western cafe delivery", q: "쿠폰 도장", link: "https://link.coupang.com/a/jpZuwGHEWW" }
  ]},
  { k: "safe", n: "안전·표시물", items: [
    { n: "소화기", d: "주방용은 따로. 종류와 수량은 소방서 기준 확인", q: "K급 소화기", link: "https://link.coupang.com/a/jpZuB9fZAG" },
    { n: "구급함", d: "화상 연고, 밴드 포함", q: "구급함 세트", link: "https://link.coupang.com/a/jpZuIjj4Fw" },
    { n: "원산지 표시판", d: "표시 품목은 관할 기관 기준 확인", f: "chicken korean bbq pub sushi chinese bunsik western delivery", q: "원산지 표시판", link: "https://link.coupang.com/a/jpZuNA8wjA" },
    { n: "영업신고증·사업자등록증 액자", d: "", q: "사업자등록증 액자", link: "https://link.coupang.com/a/jpZuS0mMVM" },
    { n: "가격표·메뉴 게시판", d: "", q: "메뉴 게시판", link: "https://link.coupang.com/a/jpZuYx61rU" },
    { n: "청소년 주류 판매 금지 표지", d: "", f: "chicken korean bbq pub sushi chinese bunsik western", q: "청소년 주류 판매 금지 스티커", link: "https://link.coupang.com/a/jpZu3Onu1I" },
    { n: "금연·화장실·미끄럼 주의 표지", d: "", q: "금연 스티커 표지판", link: "https://link.coupang.com/a/jpZu9c1iw0" },
    { n: "가스 누설 경보기", d: "", f: "chicken korean bbq pub sushi chinese bunsik western delivery", q: "가스 누설 경보기", link: "https://link.coupang.com/a/jpZveJhGIm" },
    { n: "위생 점검표·온도 기록지", d: "", q: "냉장고 온도 기록지", link: "https://link.coupang.com/a/jpZvj0EjdY" }
  ]},
  { k: "sign", n: "간판·홍보물", items: [
    { n: "입간판·배너 거치대", d: "", f: "chicken korean bbq pub sushi chinese bunsik western cafe", q: "입간판 배너 거치대", link: "https://link.coupang.com/a/jpZvprMEdo" },
    { n: "오픈 현수막", d: "" , f: "chicken korean bbq pub sushi chinese bunsik western cafe", q: "오픈 현수막 제작", link: "https://link.coupang.com/a/jpZvuQvzfU" },
    { n: "LED 네온사인·오픈 사인", d: "", f: "chicken korean bbq pub sushi chinese bunsik western cafe", q: "LED 네온사인 OPEN", link: "https://link.coupang.com/a/jpZvAg9Pwq" },
    { n: "메뉴 포스터·창문 시트지", d: "", f: "chicken korean bbq pub sushi chinese bunsik western cafe", q: "메뉴 포스터 제작", link: "https://link.coupang.com/a/jpZvFS3WIC" },
    { n: "전단지·자석 스티커", d: "", q: "자석 전단지", link: "https://link.coupang.com/a/jpZvK7jXxc" },
    { n: "오픈 행사 풍선·장식", d: "", f: "chicken korean bbq pub sushi chinese bunsik western cafe", q: "개업 풍선 장식", link: "https://link.coupang.com/a/jpZvQE4b3k" },
    { n: "매장 인테리어 공사", d: "숲인테리어 견적 보기", est: true, f: "chicken korean bbq pub sushi chinese bunsik western cafe delivery" }
  ]}
];
