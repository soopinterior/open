// 개업 준비물 목록. 숫자·글자는 이 파일만 고치면 됩니다.
// 업종의 t: 업종을 골랐을 때 제목 아래에 보이는 한 줄 안내.
// f: 해당 업종(띄어쓰기로 구분). 없으면 모든 업종.
// link: 제휴 링크. 비어 있으면 "링크 준비 중"으로 보입니다.
// q: 쿠팡 검색어(링크가 가리키는 검색 결과). 검색어를 바꾸면 링크도 새로 발급해야 합니다.
// plink·pimg·pname: 쿠팡 파트너스 "상품 링크"에서 받은 대표 상품의 링크·공식 배너 사진·상품 이름. 품절되면 이 세 개를 지우면 됩니다.
// ref: true 이면 링크 대신 "상담 연결" (포스기·CCTV 같은 소개 품목)

const 설정 = {
  이름: "개업준비물",            // 임시 이름
  한줄: "오픈 전에 살 것, 빠짐없이 정리해 뒀습니다",
  상담전화: "010-6481-0856",
  견적주소: "https://soopinterior.github.io/"
};

const 업종 = [
  { k: "chicken", n: "치킨집", t: "튀김기 둘레 소모품과 포장 박스에 돈이 가장 많이 듭니다. 포장·배달 손님이 많다면 박스와 치킨무 용기부터 넉넉히 잡으세요." },
  { k: "korean", n: "한식당", t: "뚝배기, 공기, 찬기처럼 한 상에 올라가는 그릇 수가 많습니다. 깨지는 것까지 생각해 좌석 수보다 여유 있게 준비하세요." },
  { k: "bbq", n: "고깃집", t: "불판, 집게, 가위는 테이블마다 한 벌씩 필요하고 바꿔 줄 여분도 있어야 합니다. 손님용 앞치마와 냄새 제거 용품도 빠뜨리기 쉽습니다." },
  { k: "pub", n: "주점·호프", t: "잔 종류가 많고 잘 깨져서 좌석 수보다 넉넉히 준비해야 합니다. 소주잔과 맥주잔은 주류 도매상에서 주는 경우가 있으니 사기 전에 먼저 물어보세요." },
  { k: "sushi", n: "스시·일식", t: "칼과 도마, 그리고 음식을 돋보이게 하는 그릇이 중심입니다. 위생 장갑과 행주 같은 소모품은 매일 나가니 묶음으로 준비하세요." },
  { k: "chinese", n: "중식당", t: "웍과 국자, 큰 면기가 기본입니다. 배달을 한다면 면 요리용 용기와 랩, 실링 용품을 따로 챙겨야 합니다." },
  { k: "bunsik", n: "분식", t: "가볍고 잘 안 깨지는 멜라민 그릇을 많이 씁니다. 포장 손님이 많아 용기와 비닐이 빨리 줄어드니 여유 있게 준비하세요." },
  { k: "western", n: "피자·양식", t: "피자 박스는 크기별로, 파스타는 접시와 포장용기를 따로 준비합니다. 포크, 나이프, 냅킨 수량도 함께 챙기세요." },
  { k: "cafe", n: "카페·디저트", t: "컵, 뚜껑, 홀더, 빨대는 크기를 서로 맞춰서 사야 합니다. 들고 나가는 손님이 얼마나 되느냐에 따라 수량이 크게 달라집니다." },
  { k: "delivery", n: "배달 전문", t: "그릇 대신 포장용기가 전부입니다. 메뉴마다 맞는 용기 크기를 먼저 정한 뒤 비닐, 수저, 스티커를 거기에 맞추세요." }
];

const 분류 = [
  { k: "dish", n: "그릇·접시", items: [
    { n: "원형 접시 (대·중·소)", d: "메인 요리용. 좌석 수의 1.5배", f: "chicken korean bbq pub sushi chinese bunsik western cafe", q: "업소용 원형 접시", link: "https://link.coupang.com/a/jpZinN79RQ", plink: "https://link.coupang.com/a/jp0s8W3Dz2", pimg: "https://image9.coupangcdn.com/image/affiliate/banner/c7a56a34bf7997ca05bb42884f1844c0@2x.jpg", pname: "굿다이닝 매트 원형 접시, G-0212(30.3×3.4cm), 1개" },
    { n: "앞접시", d: "좌석 수의 2배", f: "chicken korean bbq pub sushi chinese bunsik western", q: "업소용 앞접시", link: "https://link.coupang.com/a/jpZis9vpMO" },
    { n: "찬기·소스 종지", d: "반찬, 양념, 소스용", f: "chicken korean bbq pub sushi chinese bunsik western", q: "업소용 찬기 종지", link: "https://link.coupang.com/a/jpZiyyqOqa", plink: "https://link.coupang.com/a/jp0tACFdJY", pimg: "https://image1.coupangcdn.com/image/affiliate/banner/b75631bcefa83e0b9c3708a396e7b0ff@2x.jpg", pname: "라이프초이스 블랙 멜라민 3구, 10개" },
    { n: "밥공기·국그릇", d: "스텐 또는 도자기", f: "korean bbq bunsik chinese", q: "업소용 스텐 밥공기", link: "https://link.coupang.com/a/jpZiNkkgTs", plink: "https://link.coupang.com/a/jp0tNfwUtU", pimg: "https://image1.coupangcdn.com/image/affiliate/banner/5eaaee678d670d9f2cf9411f385409e6@2x.jpg", pname: "마더쿡 스테인레스 27종 굽합 식기세트 업소용 밥그릇 밥공기 식당용 한식 일식 중식, 1개, 무광 뚜껑만" },
    { n: "뚝배기·돌솥", d: "받침 포함", f: "korean bbq", q: "업소용 뚝배기", link: "https://link.coupang.com/a/jpZiTNptGC", plink: "https://link.coupang.com/a/jp0tZXCKGG", pimg: "https://image14.coupangcdn.com/image/affiliate/banner/2edf880cc0d78ff208795d000fc9e788@2x.jpg", pname: "경산세라믹 찌개솥 강돌이 뚝배기 계란찜 계란찜 된장찌개 초강도내열 업소용, 20개, 14cm" },
    { n: "면기·짬뽕기", d: "국물 면 요리용", f: "chinese bunsik korean sushi", q: "업소용 면기", link: "https://link.coupang.com/a/jpZiZjr7qm", plink: "https://link.coupang.com/a/jp0u5QQ9GC", pimg: "https://image13.coupangcdn.com/image/affiliate/banner/5431703c54b8fa88c9265d59fa8e0a6a@2x.jpg", pname: "굿다이닝 매트 둥근볼, G-0414(블랙), 1개" },
    { n: "중화 접시·탕수육 접시", d: "타원 대접시", f: "chinese", q: "중화 접시", link: "https://link.coupang.com/a/jpZi4SClAO" },
    { n: "초밥 접시·나무 게타", d: "초밥 담음용", f: "sushi", q: "초밥 게타", link: "https://link.coupang.com/a/jpZja9jiV2", plink: "https://link.coupang.com/a/jp0vjQTMiG", pimg: "https://img3c.coupangcdn.com/image/affiliate/banner/7220ceb3bbb95772389bcfc4468e8ace@2x.jpg", pname: "토게이(TOUGEI) 원목 스시게타 S사이즈 비치우드 초밥 플레이트 1개입, 1개" },
    { n: "사시미 접시", d: "긴 접시, 얼음 접시", f: "sushi pub", q: "업소용 사시미 접시", link: "https://link.coupang.com/a/jpZjgI30do" },
    { n: "간장 종지·와사비 접시", d: "", f: "sushi", q: "간장 종지", link: "https://link.coupang.com/a/jpZjlQRmLY" },
    { n: "치킨 바스켓·유산지", d: "홀 손님용 담음", f: "chicken pub", q: "치킨 바스켓", link: "https://link.coupang.com/a/jpZjrniYLs" },
    { n: "안주 접시·나무 플레이트", d: "마른안주, 모둠 안주용", f: "pub chicken", q: "나무 플레이트 도마", link: "https://link.coupang.com/a/jpZjwBbia4" },
    { n: "철판·스테이크 플레이트", d: "나무 받침 포함", f: "western bbq pub", q: "스테이크 철판", link: "https://link.coupang.com/a/jpZjCvlPYi" },
    { n: "파스타 볼·샐러드 볼", d: "", f: "western cafe", q: "파스타 볼", link: "https://link.coupang.com/a/jpZjIn1gzY" },
    { n: "피자 팬·피자 플레이트", d: "", f: "western", q: "피자 팬", link: "https://link.coupang.com/a/jpZjNIn6oC" },
    { n: "멜라민 분식 그릇", d: "떡볶이, 순대, 튀김 접시", f: "bunsik", q: "업소용 멜라민 분식 그릇", link: "https://link.coupang.com/a/jpZjTs1ETk" },
    { n: "디저트 접시·케이크 스탠드", d: "", f: "cafe", q: "케이크 스탠드", link: "https://link.coupang.com/a/jpZjYRj0z6" },
    { n: "쟁반·서빙 트레이", d: "미끄럼 방지형", f: "chicken korean bbq pub sushi chinese bunsik western cafe", q: "논슬립 쟁반", link: "https://link.coupang.com/a/jpZj35cjZI", plink: "https://link.coupang.com/a/jp0vMDoLw4", pimg: "https://img4c.coupangcdn.com/image/affiliate/banner/fd915076ffbe96e7501bbe8e65a48ccb@2x.jpg", pname: "리빙메이트 우디브라운 논슬립 손잡이 쟁반, 2개, 우드무늬" }
  ]},
  { k: "cup", n: "컵·잔·수저", items: [
    { n: "물컵", d: "좌석 수의 2배", f: "chicken korean bbq pub sushi chinese bunsik western", q: "업소용 물컵", link: "https://link.coupang.com/a/jpZj9wLekS", plink: "https://link.coupang.com/a/jp0v0xNZnw", pimg: "https://image2.coupangcdn.com/image/affiliate/banner/d67553a65e42d47f2b490ee16c726666@2x.jpg", pname: "리온 스텐 샤틴 물컵 국산 27종 업소용 식당 병원 어린이집, 중, 50개" },
    { n: "물병", d: "테이블 수만큼", f: "chicken korean bbq pub sushi chinese bunsik western", q: "업소용 물병", link: "https://link.coupang.com/a/jpZkeLquse" },
    { n: "수저·젓가락", d: "좌석 수의 3배", f: "chicken korean bbq pub sushi chinese bunsik western", q: "업소용 수저 젓가락", link: "https://link.coupang.com/a/jpZkkkoe1Q", plink: "https://link.coupang.com/a/jp0wesZ9VI", pimg: "https://img5c.coupangcdn.com/image/affiliate/banner/e8e979b0328f195703cc38b88c6a317b@2x.jpg", pname: "업소용 스텐 민무늬 수저세트 100개, 실버, 숟가락+젓가락 세트" },
    { n: "포크·나이프·스푼", d: "", f: "western cafe chicken", q: "업소용 커트러리", link: "https://link.coupang.com/a/jpZkpGuVdk" },
    { n: "수저통·수저받침", d: "", f: "chicken korean bbq pub sushi chinese bunsik western", q: "업소용 수저통", link: "https://link.coupang.com/a/jpZkveYzZY" },
    { n: "생맥주잔 500cc·피처", d: "", f: "chicken pub bbq", q: "생맥주잔 500cc", link: "https://link.coupang.com/a/jpZkCgpfwX" },
    { n: "소주잔·맥주잔", d: "주류 도매상 제공 여부 먼저 확인", f: "chicken korean bbq pub sushi chinese bunsik", q: "소주잔 맥주잔", link: "https://link.coupang.com/a/jpZkHDVVmK" },
    { n: "하이볼잔·칵테일잔", d: "", f: "pub sushi western", q: "하이볼잔", link: "https://link.coupang.com/a/jpZkMTDcGq" },
    { n: "와인잔", d: "", f: "western pub", q: "업소용 와인잔", link: "https://link.coupang.com/a/jpZkSz3C6S" },
    { n: "사케잔·도쿠리", d: "", f: "sushi pub", q: "도쿠리 사케잔 세트", link: "https://link.coupang.com/a/jpZkXYq6kS" },
    { n: "찻잔·녹차잔", d: "", f: "sushi chinese", q: "업소용 찻잔", link: "https://link.coupang.com/a/jpZk4bUmYu" },
    { n: "머그컵·유리잔", d: "매장용", f: "cafe", q: "카페 머그컵", link: "https://link.coupang.com/a/jpZk9QsYCa", plink: "https://link.coupang.com/a/jp0wTKrk60", pimg: "https://image7.coupangcdn.com/image/affiliate/banner/f7bafcbc6fef2143ef66935799ddfbc7@2x.jpg", pname: "프랜드커피 KYJ 라떼 머그잔 300ml 6종 (선택형), 레드, 1개" },
    { n: "티스푼·머들러", d: "", f: "cafe", q: "티스푼", link: "https://link.coupang.com/a/jpZlpkaLoj" }
  ]},
  { k: "tool", n: "조리도구", items: [
    { n: "칼·도마 세트", d: "육류, 채소, 생선용 색깔 구분", q: "업소용 도마", link: "https://link.coupang.com/a/jpZluQ6r6G", plink: "https://link.coupang.com/a/jp0xiZnLS8", pimg: "https://img4a.coupangcdn.com/image/affiliate/banner/8ac46dad17b4aa18b379d676a3cdd4ab@2x.jpg", pname: "씨맥스 업소용 주문제작 위생 도마 25T, 백색(White), 1개" },
    { n: "냄비·솥·육수통", d: "" , f: "chicken korean bbq pub sushi chinese bunsik western delivery", q: "업소용 육수통", link: "https://link.coupang.com/a/jpZlBau2Tc" },
    { n: "프라이팬", d: "", f: "chicken korean bbq pub sushi bunsik western cafe delivery", q: "업소용 프라이팬", link: "https://link.coupang.com/a/jpZlG3hQCy" },
    { n: "중화 웍·중화 국자", d: "", f: "chinese", q: "중화 웍", link: "https://link.coupang.com/a/jpZlMUY7Mq" },
    { n: "국자·집게·뒤집개", d: "", q: "업소용 국자", link: "https://link.coupang.com/a/jpZlSzqmiq", plink: "https://link.coupang.com/a/jp0xwZi1nw", pimg: "https://img5c.coupangcdn.com/image/affiliate/banner/af459cfa1818e53c471bccd007ffa45f@2x.jpg", pname: "업소용 꿈에본 국자 5개묶음, 소(5p), 1세트" },
    { n: "스텐 바트·밧드", d: "재료 정리, 소분용", q: "스텐 밧드", link: "https://link.coupang.com/a/jpZlYIXuHA", plink: "https://link.coupang.com/a/jp0xKEDUey", pimg: "https://image10.coupangcdn.com/image/affiliate/banner/fa23c28b4411c868fcbb492dd1a8ba0a@2x.jpg", pname: "마더쿡 강화 스텐 사각 밧드 보관용기 반찬통 주방용품 바트, 6인치몸체만, 5개" },
    { n: "믹싱볼·채반", d: "", q: "업소용 믹싱볼", link: "https://link.coupang.com/a/jpZl4fftYW" },
    { n: "저울·계량컵·계량스푼", d: "", q: "주방 전자저울", link: "https://link.coupang.com/a/jpZl9qQ0l2" },
    { n: "온도계·타이머", d: "튀김 온도, 조리 시간 관리", q: "조리용 온도계", link: "https://link.coupang.com/a/jpZmfNvxqC" },
    { n: "튀김망·기름 거름망", d: "", f: "chicken pub bunsik sushi chinese delivery", q: "튀김망", link: "https://link.coupang.com/a/jpZmlcJN2O", plink: "https://link.coupang.com/a/jp0xXHk5Om", pimg: "https://img3a.coupangcdn.com/image/affiliate/banner/68ed60041575c92958eb9a99b49bc7dc@2x.jpg", pname: "홈앤비전 업소용 튀김용 스텐 튀김기 튀김바스켓 튀김망 대형, 대, 1개" },
    { n: "파우더 통·반죽 통", d: "염지, 반죽용", f: "chicken delivery", q: "업소용 반죽통", link: "https://link.coupang.com/a/jpZmqA7hgO" },
    { n: "사시미칼·샤리통·초밥틀", d: "", f: "sushi", q: "사시미칼", link: "https://link.coupang.com/a/jpZmv5Vqdo" },
    { n: "고기 집게·가위", d: "테이블 수의 2배", f: "bbq korean", q: "고기 집게 가위", link: "https://link.coupang.com/a/jpZmBqahB6", plink: "https://link.coupang.com/a/jp0ybmBtuu", pimg: "https://img1c.coupangcdn.com/image/affiliate/banner/bc3284aaaeefbf940af4b125a7ec7df2@2x.jpg", pname: "비로르 304 스텐 핀셋 주방 집게 + 삼각 가위 고기 요리 집게, 1세트" },
    { n: "불판·석쇠", d: "여분 포함", f: "bbq", q: "고기 불판", link: "https://link.coupang.com/a/jpZmGGAZci" },
    { n: "피자 커터·피자삽", d: "", f: "western", q: "피자 커터", link: "https://link.coupang.com/a/jpZmL8nDY4" },
    { n: "떡볶이 팬·어묵 꼬치·튀김 집게", d: "", f: "bunsik", q: "떡볶이 팬", link: "https://link.coupang.com/a/jpZmRwl8Xk" },
    { n: "탬퍼·스팀피처·샷잔", d: "", f: "cafe", q: "스팀피처", link: "https://link.coupang.com/a/jpZmWWxjeC" },
    { n: "소스통·소스 디스펜서", d: "", q: "소스 디스펜서", link: "https://link.coupang.com/a/jpZm3g6x7Q" },
    { n: "밀폐용기·식재료 보관통", d: "날짜 라벨과 함께", q: "업소용 밀폐용기", link: "https://link.coupang.com/a/jpZm8ElCPA", plink: "https://link.coupang.com/a/jp0yoW7a8q", pimg: "https://image15.coupangcdn.com/image/affiliate/banner/8f22c1c2db3be567dc8585f09ed53219@2x.jpg", pname: "엠엔피 밀폐용기 김치통 냉장고 냉동실 정리용기 5000ml, 1개, 5세트" }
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
    { n: "치킨 박스·속지", d: "한 마리, 두 마리, 손잡이형", f: "chicken delivery", q: "치킨 박스", link: "https://link.coupang.com/a/jpZo5IJHkO", plink: "https://link.coupang.com/a/jp0yCN3mJE", pimg: "https://img1c.coupangcdn.com/image/affiliate/banner/9f63194b35bbfa26cbcc054daf5584b5@2x.jpg", pname: "합지 손잡이형 한마리 치킨박스 다크레드, L8120054A 합지손잡한치킨레드50, 50개" },
    { n: "치킨무 용기·소스컵", d: "", f: "chicken delivery", q: "소스컵 용기", link: "https://link.coupang.com/a/jpZpa7ICpo", plink: "https://link.coupang.com/a/jp0yQntxN6", pimg: "https://img5c.coupangcdn.com/image/affiliate/banner/5aa84ec3ba26deedd488f47d2e4b148f@2x.jpg", pname: "에스제이케미칼 70파이 소스용기 컵 소 블랙 배달 양념 용기 2000개 세트, 1개, 2000개입" },
    { n: "탕·찜·죽 용기", d: "", f: "korean chinese bunsik delivery bbq", q: "탕 용기 포장", link: "https://link.coupang.com/a/jpZpgQkJpc", plink: "https://link.coupang.com/a/jp0y4xUVQy", pimg: "https://image14.coupangcdn.com/image/affiliate/banner/4b34681fbaa3daac965bd6bd6dfc27b0@2x.jpg", pname: "참조은팩 미니탕195 소 중 대 (백색 블랙) 400세트, 미니탕195소, 블랙, 1세트" },
    { n: "도시락·덮밥 용기", d: "", f: "korean bbq sushi delivery", q: "도시락 용기", link: "https://link.coupang.com/a/jpZpmWH1Nc", plink: "https://link.coupang.com/a/jp0zizTdVQ", pimg: "https://img2c.coupangcdn.com/image/affiliate/banner/4d31cfd9e5f6fd90c87e2218d87b5f77@2x.jpg", pname: "리브애즈미 일회용 포장 용기 정사각 오픈형 뚜껑 세트 크라프트 150*150*85, 1박스, 300개" },
    { n: "반찬 용기", d: "", f: "korean bbq delivery", q: "반찬 포장 용기", link: "https://link.coupang.com/a/jpZptozIwS" },
    { n: "초밥 포장 용기", d: "", f: "sushi", q: "초밥 포장 용기", link: "https://link.coupang.com/a/jpZpANUxFI" },
    { n: "중화 용기 (짬짜면, 탕수육)", d: "", f: "chinese", q: "중화 포장 용기", link: "https://link.coupang.com/a/jpZpFQWfsq" },
    { n: "피자 박스·삼발이", d: "", f: "western delivery", q: "피자 박스", link: "https://link.coupang.com/a/jpZpLjEPaC", plink: "https://link.coupang.com/a/jp0zvkeAkm", pimg: "https://img3c.coupangcdn.com/image/affiliate/banner/2c1ee664c4d31a4bb0b80cc8c60b5249@2x.jpg", pname: "13인치 팔각 피자박스(50개) 340x340x045, L8120040A, 1세트" },
    { n: "떡볶이·튀김 포장 용기", d: "", f: "bunsik delivery", q: "떡볶이 포장 용기", link: "https://link.coupang.com/a/jpZpQM84JM" },
    { n: "실링기·실링 필름", d: "국물 새지 않게", f: "korean chinese bunsik delivery chicken", q: "실링기", link: "https://link.coupang.com/a/jpZpWD4EYC" },
    { n: "테이크아웃 컵·뚜껑·홀더·캐리어", d: "", f: "cafe", q: "테이크아웃 컵", link: "https://link.coupang.com/a/jpZp2naQHk", plink: "https://link.coupang.com/a/jp0zI6V3Po", pimg: "https://static.coupangcdn.com/image/affiliate/banner/2998fb4102a0a49158cbd4d7f415090b@2x.jpg", pname: "국내생산 일회용 커피컵 테이크아웃컵 천연펄프 390ml (13온스) 무지 종이컵, 1개, 1000개" },
    { n: "디저트 박스·케이크 상자", d: "", f: "cafe", q: "케이크 상자", link: "https://link.coupang.com/a/jpZp8bMM0W" },
    { n: "빨대·컵 스티커", d: "", f: "cafe", q: "카페 빨대", link: "https://link.coupang.com/a/jpZqeer1Rk" },
    { n: "일회용 수저 세트", d: "수저, 젓가락, 물티슈 묶음" , f: "chicken korean bbq pub sushi chinese bunsik western delivery", q: "일회용 수저 세트", link: "https://link.coupang.com/a/jpZqjySn7c", plink: "https://link.coupang.com/a/jp0AdtkplA", pimg: "https://image5.coupangcdn.com/image/affiliate/banner/0a383d8908300d879b407457d1cf1f5d@2x.jpg", pname: "[당일발송]도토리팩 일회용 수저세트 튼튼한 일회용 수저세트 (숟가락 신재료 국내제작 및 포장), 1세트, 500개, 블랙" },
    { n: "배달 봉투·비닐봉투", d: "", q: "배달 비닐봉투", link: "https://link.coupang.com/a/jpZqo7Ve9Y", plink: "https://link.coupang.com/a/jp0Arn4KLl", pimg: "https://image13.coupangcdn.com/image/affiliate/banner/383a491de4a06343ae7a06b888c8441a@2x.jpg", pname: "로로팩 배달음식 포장용 비닐봉투 유백 소, 15L, 100개" },
    { n: "배달 스티커·안심 스티커", d: "" , f: "chicken korean bbq sushi chinese bunsik western delivery", q: "배달 안심 스티커", link: "https://link.coupang.com/a/jpZqupulgq" },
    { n: "랩·호일·위생백", d: "", q: "업소용 랩", link: "https://link.coupang.com/a/jpZqz02JA4" }
  ]},
  { k: "wear", n: "유니폼·작업복", items: [
    { n: "앞치마", d: "직원 수의 2배", q: "업소용 앞치마", link: "https://link.coupang.com/a/jpZqGlffO0", plink: "https://link.coupang.com/a/jp0FfoT8AS", pimg: "https://img3a.coupangcdn.com/image/affiliate/banner/bc8d96e716ac90062dbf04efc7a1c5b3@2x.jpg", pname: "유니드언 길이조절 방수 앞치마, 블랙, 1개" },
    { n: "조리복 상의", d: "", f: "chicken korean bbq pub sushi chinese bunsik western delivery", q: "업소용 조리복 상의", link: "https://link.coupang.com/a/jpZqNKtYGW", plink: "https://link.coupang.com/a/jp0ASVCb9M", pimg: "https://img3c.coupangcdn.com/image/affiliate/banner/d5c015e98f7e6bc639504eb9859f9f73@2x.jpg", pname: "반목티셔츠(피치기모)/조리사복/조리복/듀다스" },
    { n: "조리모·위생모", d: "", q: "조리모", link: "https://link.coupang.com/a/jpZqUdoXtI", plink: "https://link.coupang.com/a/jp0A6FaOnk", pimg: "https://static.coupangcdn.com/image/affiliate/banner/5dcca5074a09cada14d7d4966f8c3c13@2x.jpg", pname: "조리모자 20매 쉐프 부직포 종이 주방모 사이즈 조절 위생모자 일회용 한식 양식 일식, 9cm, 1개, 흰색" },
    { n: "두건·머릿수건", d: "", q: "주방 두건", link: "https://link.coupang.com/a/jpZq0BWAbQ" },
    { n: "홀 유니폼 티셔츠", d: "가게 이름 인쇄", f: "chicken korean bbq pub sushi chinese bunsik western cafe", q: "단체 유니폼 티셔츠", link: "https://link.coupang.com/a/jpZreXxrP2" },
    { n: "이타마에 복·하치마키", d: "", f: "sushi", q: "일식 조리복", link: "https://link.coupang.com/a/jpZrkUbggC" },
    { n: "미끄럼 방지 주방화", d: "", q: "업소용 미끄럼 방지 주방화", link: "https://link.coupang.com/a/jpZrqyHCjQ", plink: "https://link.coupang.com/a/jp0Bkma2qi", pimg: "https://img3a.coupangcdn.com/image/affiliate/banner/fdee621332669451c031336e220b6e25@2x.jpg", pname: "띵크프로덕트 국내생산 논슬립 주방화 슬리퍼형, 1개, 블랙 250mm" },
    { n: "방수 앞치마·장화", d: "설거지, 주방 청소용", q: "방수 앞치마", link: "https://link.coupang.com/a/jpZrvVbZUi" },
    { n: "위생 장갑·고무장갑", d: "", q: "업소용 위생장갑", link: "https://link.coupang.com/a/jpZrBsP79w", plink: "https://link.coupang.com/a/jp0Bzt1Ibt", pimg: "https://image12.coupangcdn.com/image/affiliate/banner/ef368f75ae721facb1fa075e89944c88@2x.jpg", pname: "더핸즈 위생장갑 실속형 600매, 10세트, 600개입" },
    { n: "내열 장갑·토시", d: "", f: "chicken bbq chinese bunsik western pub delivery", q: "내열 장갑", link: "https://link.coupang.com/a/jpZrHFg6xM" },
    { n: "명찰", d: "", q: "직원 명찰", link: "https://link.coupang.com/a/jpZrMYQFps" }
  ]},
  { k: "clean", n: "위생·청소", items: [
    { n: "주방 세제·세척기 세제", d: "", q: "업소용 주방세제", link: "https://link.coupang.com/a/jpZrSpMwN2" },
    { n: "수세미·행주", d: "", q: "업소용 행주", link: "https://link.coupang.com/a/jpZrX1Ltqn", plink: "https://link.coupang.com/a/jp0BNAzPWe", pimg: "https://image6.coupangcdn.com/image/affiliate/banner/1737804590308e39bfe7fa5b29b187ad@2x.jpg", pname: "하트민 초극세사 2겹 요술 행주 파랑 46g, 20개" },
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
    { n: "냅킨·냅킨통", d: "", f: "chicken korean bbq pub sushi chinese bunsik western cafe", q: "업소용 냅킨", link: "https://link.coupang.com/a/jpZsXeflym", plink: "https://link.coupang.com/a/jp0B2h9bI4", pimg: "https://image12.coupangcdn.com/image/affiliate/banner/a905d5e5a368c8c1384be967d074cda8@2x.jpg", pname: "8000매칵테일냅킨갈색지 고급냅킨 napkin 갈색무지 천연펄프 커피숍 업소용 대용량, 1박스, 브라운, 8000매" },
    { n: "물티슈", d: "가게 이름 인쇄 가능", f: "chicken korean bbq pub sushi chinese bunsik western cafe", q: "업소용 물티슈", link: "https://link.coupang.com/a/jpZs2xSK6u", plink: "https://link.coupang.com/a/jp0Cf9fBkH", pimg: "https://image9.coupangcdn.com/image/affiliate/banner/e810079bb0c2d0e52bfdd6980a01d656@2x.jpg", pname: "하트민 업소용 개별포장 물티슈, 80g, 800개입, 1개" },
    { n: "호출벨", d: "", f: "chicken korean bbq pub sushi chinese bunsik western", q: "식당 호출벨", link: "https://link.coupang.com/a/jpZs7XA6rA", plink: "https://link.coupang.com/a/jp0CtMGpOu", pimg: "https://image7.coupangcdn.com/image/affiliate/banner/d9b413ac0a0d255068b63c351ecead49@2x.jpg", pname: "이지콜 BT-2003 + 블랙 20개 무선호출벨 세트, 40) EY-2003모니터 1개+호출벨(블랙) 20개, 1개+호출벨(블랙) 20개" },
    { n: "메뉴판·메뉴꽂이", d: "", f: "chicken korean bbq pub sushi chinese bunsik western cafe", q: "메뉴판", link: "https://link.coupang.com/a/jpZtdwxAaq", plink: "https://link.coupang.com/a/jp0CHJ4fRY", pimg: "https://img2c.coupangcdn.com/image/affiliate/banner/f2e8114f24eb88336fc3353a53a57345@2x.jpg", pname: "디오 원목 벽메뉴판, 기본형" },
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
