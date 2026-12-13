# Ido’s Academic Blog

[idoji.github.io](https://idoji.github.io/)의 Jekyll 소스입니다. 한국어 글, 공개 연구 프로젝트, 개인 관심사를 한곳에 모았습니다.

## 로컬 미리보기

Ruby 3 이상과 Bundler, Python 3가 필요합니다. 이 Mac에서는 시스템 Ruby가 오래된 경우 설치된 Homebrew Ruby를 찾아 사용합니다. 이 저장소의 의존성은 `vendor/bundle`에 설치합니다.

```sh
./scripts/blog install
./scripts/blog check
./scripts/blog preview
```

이미 설치했다면 마지막 명령만으로 다시 빌드하고 [로컬 미리보기](http://127.0.0.1:4183/)를 시작합니다. 같은 포트가 사용 중이면 `PORT=4184 ./scripts/blog preview`처럼 바꿀 수 있습니다. 서버가 실행 중일 때는 다른 터미널에서 `./scripts/blog build`를 실행하고 브라우저를 새로 고치면 수정 내용이 보입니다.

`./scripts/blog check`는 프로덕션 빌드 후 내부 링크와 앵커, 검색 색인, Atom 피드, 사이트맵, 기존 추적 코드와 외부 리소스 참조를 검사합니다. 실제 공개 배포나 GitHub 설정 변경은 수행하지 않습니다. Jekyll과 플러그인은 [GitHub Pages 지원 버전](https://pages.github.com/versions/)에 맞춰 구성했습니다.

## 글 쓰기

`_posts/YYYY-MM-DD-short-title.md`에 아래와 같이 작성합니다. 글 주소는 기본적으로 `/notes/short-title/`입니다. 주제별 기본 삽화가 사용되며 개별 표지는 `assets/img/`에 저장하고 `cover`에 파일명만 적습니다.

```yaml
---
title: 분석 노트 제목
description: 글 목록과 검색 결과에 사용할 짧은 설명
section: research
tags: [ADNI, fMRI]
---
```

| 주제 | section |
| --- | --- |
| Biostatistics | biostatistics |
| Research | research |
| Programming | programming |
| AI & Agents | ai-agents |
| Personal | personal |

홈에는 최근 글 5편이 표시됩니다. 전체 글은 `/archive/`에 모이며, 검색창은 돋보기 또는 `/` 키로 열 수 있습니다. 검색어는 브라우저 안에서만 처리합니다. 다크 모드는 브라우저의 로컬 저장소에만 기록됩니다.

기존 글 [데이터 사이언스를 계속 공부해야 할까](_posts/2024-09-17-data-science.md)는 2024년 본문과 URL을 보존했습니다. 이전 테마 예제와 사용 설명서는 원본 커밋 `dfcc1bd`에서 확인할 수 있습니다.

## 소개와 개인 영역

- [About Me](about.html)의 연구 관심사는 [공개 프로필](https://github.com/IDOJI/IDOJI)에서 확인했습니다. 공개 이력은 [프로필 데이터](_data/profile.yml)에 작성합니다. 빈 목록은 자동으로 숨깁니다.
- `education`, `experience`, `publications`에는 각각 `period`, `title`, `detail`, 선택적 `url` 필드를 가진 항목을 추가합니다. 본인 논문과 읽은 논문은 구분합니다.
- [Research](research.html)에서 공개 프로젝트와 읽은 논문을 편집합니다. 예제는 가상 자료를 사용하며 연구 참여자의 원자료나 식별자를 포함하지 않습니다.
- [캐릭터 목록](_data/characters.yml)의 첫 항목이 홈과 Personal에 표시됩니다. 상세 페이지는 모든 항목을 순서대로 보여 줍니다.
- 공식 캐릭터 소개는 [TV 애니메이션 주술회전](https://jujutsukaisen.jp/character/index_2nd.php)에서 확인할 수 있습니다. 삽화는 비공식 팬아트이며 생성 기록은 [삽화 문서](docs/illustrations.md)에 있습니다.

## 출처와 라이선스

원본 Satellite 테마의 [MIT 고지](LICENSE)를 유지합니다. 웹폰트는 [Pretendard](assets/fonts/Pretendard-OFL.txt)와 [Newsreader](assets/fonts/Newsreader-OFL.txt)를 자체 호스팅합니다. 페이지에서 외부 댓글, 분석 태그 및 방문자 카운터를 불러오지 않습니다.
