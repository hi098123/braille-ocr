# 점자 OCR

사진이나 스크린샷 속 점자를 읽어 **유니코드 점자 문자(U+2800–U+28FF)** 로 돌려주는 웹 도구입니다.
메인 화면의 버튼으로 팝업을 열고, 사진을 첨부하거나 촬영하면 인식 결과를 확인·수정한 뒤 **완료**로 글상자에 넣습니다.

- 이미지는 서버로 보내지 않고 브라우저 안에서만 처리합니다.
- 점자를 한글 등으로 번역하지 않고 점 모양 그대로(유니코드 점자) 출력합니다.
- 스크린샷(점자 글꼴)은 색 차이로, 사진(볼록한 점)은 점 검출 모델로 읽습니다. SimBraille처럼 빈 점 자리를 옅게 표시하는 글꼴도 읽습니다.
- 계산 장치는 WebGPU → WebAssembly → JavaScript 순으로 쓸 수 있는 것을 고릅니다.
- 스크립트는 ES5 문법으로 작성되어 있어 오래된 브라우저에서도 동작합니다.

## 파일 구성

| 파일 | 내용 |
|---|---|
| `index.html` | 예제 화면: 메인 화면(글상자, 버튼)과 OCR 팝업 마크업 |
| `main.css` | 예제 메인 화면 스타일 |
| `ocr.css` | 팝업 스타일. 모든 규칙이 부모 셀렉터 `.bocr` 안에서만 적용되어 페이지의 다른 스타일과 섞이지 않음 |
| `main.js` | 팝업 동작과 예제 메인 화면 연결 (ES5) |
| `worker.js` | 인식 엔진 전체를 묶은 파일 (ES5, 웹 워커로 실행). 점 검출 모델 가중치와 WebAssembly 바이너리 포함 |
| `fonts/dots.woff2` | 결과 표시에 쓰는 점자 글꼴 (Jeomja Dots) |
| `LICENSE` | 이 프로젝트의 라이선스 (MIT) |
| `THIRD_PARTY_LICENSES.txt` | `worker.js`에 포함된 외부 코드의 라이선스 전문과 학습 자료 저작자 표시 |

`worker.js`는 모듈로 나뉜 엔진 원본을 Rollup과 Babel로 하나로 묶고 ES5로 바꾼 결과물입니다.

## 다른 페이지에 붙이기

1. `index.html`의 `<div id="bocr-root" class="bocr">…</div>` 부분(팝업)을 페이지에 넣습니다.
2. `ocr.css`와 `main.js`를 불러옵니다. `fonts/dots.woff2`는 `ocr.css` 기준 `fonts/` 폴더에 둡니다.
   `worker.js`는 기본적으로 `main.js`와 같은 폴더에서 찾습니다. `async`, `defer`, 동적 삽입으로 불러와도 `main.js` 자신의 위치를 기준으로 합니다. 다른 곳에 두려면 `data-worker` 속성으로 지정합니다(페이지 기준 경로).

   ```html
   <script src="js/main.js"></script>                                   <!-- js/worker.js 를 씀 -->
   <script src="js/main.js" data-worker="/static/ocr/worker.js"></script> <!-- 지정한 주소를 씀 -->
   ```
3. 팝업을 열 때 다음처럼 부릅니다.

```js
BrailleOCR.open(function (text) {
	// 완료를 누르면 인식한 점자 문자열이 들어온다 (여러 줄이면 \n 으로 구분)
});
BrailleOCR.close(); // 코드에서 닫을 때
```

`main.js` 끝부분의 "메인 화면" 코드는 예제 화면의 버튼(`#openOcr`)과 글상자(`#input`)를 찾아 연결합니다. 다른 화면에 붙일 때는 이 부분을 그 화면에 맞게 바꾸거나 지우세요.

### 스타일 바꾸기

- 팝업의 색은 `ocr.css` 위쪽의 `.bocr` 변수(`--bg`, `--ink`, `--block` 등)로 정합니다.
- 사진 위에 선택한 셀과 영역을 그리는 색은 `--bocr-fill`, `--bocr-roi` 변수로 바꿀 수 있습니다.
- 시스템의 밝은/어두운 화면 설정을 따르며, 문서 루트에 `data-theme="light"` 또는 `data-theme="dark"`가 있으면 그 값을 따릅니다.

## 사용 팁과 한계

- 점자 부분이 크게 나오도록 정면에서 가까이 찍고, 빛을 옆에서 비스듬히 비추면 잘 읽힙니다.
- 결과에서 붉은 셀은 확신이 낮은 셀입니다. 셀을 눌러 점을 켜고 끄거나, 빈칸·셀을 넣고 뺄 수 있습니다. 키보드로는 화살표로 셀을 옮기고 숫자 1–8로 점을 켜고 끕니다.
- 반사가 심하거나 배경 무늬가 많으면 **영역 선택**으로 점자 부분만 지정하거나 **점 직접 찍기**를 쓰세요.
- 투명한 페트병처럼 점이 거의 보이지 않는 경우는 읽지 못하고 실패로 알립니다.
- 원근이 강하거나 점이 서로 붙어 보이는 사진은 점 1~2개가 틀릴 수 있으니 결과를 확인한 뒤 쓰세요.
- 데스크톱 브라우저에서 **촬영하기**를 누르면 카메라 대신 파일 선택 창이 열립니다(브라우저 기본 동작). 휴대폰에서는 카메라가 열립니다.

## 라이선스

이 프로젝트의 코드, 학습된 모델 가중치, 점자 글꼴(`fonts/dots.woff2`)은 **MIT 라이선스**로 배포합니다. 자세한 내용은 `LICENSE`를 보세요.

배포물에 포함되거나 개발에 쓰인 외부 자료는 다음과 같습니다.

| 이름 | 라이선스 | 쓰인 곳 | 배포물에 포함 |
|---|---|---|---|
| [core-js](https://github.com/zloirock/core-js) 3.51.0 | MIT | 오래된 브라우저용 호환 코드 (`worker.js`) | 포함 |
| [Babel 보조 함수](https://github.com/babel/babel) (@babel/helpers 7.29, regenerator-runtime 포함) | MIT | ES5 변환 시 들어가는 보조 함수 (`worker.js`) | 포함 |
| [Angelina Braille Images Dataset](https://github.com/IlyaOvodov/AngelinaDataset) | CC BY 4.0 | 점 검출 모델 학습 | 데이터는 미포함, 학습한 가중치만 포함 |

`worker.js`에 들어간 core-js와 Babel 보조 함수의 라이선스 전문과 Angelina 데이터셋 저작자 표시는 `THIRD_PARTY_LICENSES.txt`에 있습니다. 이 프로젝트를 다시 배포할 때는 `LICENSE`, `THIRD_PARTY_LICENSES.txt`를 함께 두세요. 팝업의 세부 설정 맨 아래에도 학습 자료 출처가 표시됩니다.
