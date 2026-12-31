# 조지형 작가의 출간 전자책 — 두 권 통합 홍보 페이지

조지형 저자의 출간 전자책 두 권을 한 화면에서 소개하는 통합 안내 페이지입니다.

- **라이브 주소:** https://s27307580-art.github.io/books/
- **저장소:** https://github.com/s27307580-art/books (PUBLIC)

## 소개하는 책

| 항목 | 『처음 만나는 피클 AI』 | 《크루즈 여행영어, 이 한 권으로 끝》 |
|---|---|---|
| 저자 / 출판 | 조지형 지음 · e퍼플 | 조지형 지음 · e퍼플 |
| 출간일 | 2026-12-24 | 2026-12-18 |
| 가격 | 정가·판매가 15,000원 | 정가 12,000원 (예스24 쿠폰혜택가 10,800원) |
| 사양 | PDF 332쪽 · TTS: 예스24 가능 / 리디북스 미지원 | EPUB(DRM) 약 36MB · TTS 가능 |
| ISBN13 | 9791139078299 | 9791139075083 |
| 배지 | 리디북스 컴퓨터/IT 베스트셀러 18위 (2026-12-28 기준) | 전자책 EPUB · TTS 지원 |
| 예스24 | https://www.yes24.com/product/goods/208179294 | https://www.yes24.com/product/goods/207037765 |
| 리디북스 | https://ridibooks.com/books/1745013354 | https://ridibooks.com/books/1745013162 |
| 기타 | 종이책 QR·독자 자료실: https://s27307580-art.github.io/pickle-ai-book/#resources | — |

> 종이책 QR용 고정 저장소 `pickle-ai-book`은 이 페이지와 별개이며 수정하지 않습니다. 이 페이지는 그 자료실로 링크만 겁니다.

## 파일 구조

```
index.html               페이지 본문 (Hero · 두 권의 책 · 인용 · 저자 소개 · 공유 · Footer)
style.css                반응형 스타일 (크림 · 피클 그린 · 크루즈 네이비/선셋)
app.js                   주소/안내문 복사, 토스트, 모바일 네이티브 공유
assets/pickle-cover.png  『처음 만나는 피클 AI』 표지 (pickle-ai-book/assets/cover.png 복사)
assets/cruise-cover.jpg  《크루즈 여행영어》 표지 (documents/크루즈여행영어_표지.jpg 복사)
assets/og-image.png      Open Graph 공유 썸네일 (1200×630)
.nojekyll                GitHub Pages Jekyll 처리 건너뛰기
```

## 고칠 때

- 페이지 주소는 `index.html`(표시용 input·hero 문구·OG/canonical)과 `app.js`의 `PAGE_URL`, 공유용 안내문 `#share-message`에 들어 있습니다. 주소가 아니라면 일반적으로 고칠 일이 없습니다.
- 가격·순위·구매 링크가 바뀌면 `index.html`의 해당 책 카드와 공유용 안내문을 함께 고친 뒤 `main`에 푸시하면 1~2분 안에 반영됩니다.

> **주의 (공개 저장소입니다):** 개인정보(전화번호, 집 주소, 이메일, 생년월일, 회사 주소)는 넣지 않았습니다.
