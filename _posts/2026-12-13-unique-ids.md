---
title: R, SAS, Python으로 중복 없이 참여자 수 세기
description: 중복 방문과 결측 ID가 섞인 다섯 행을 세 언어로 집계하고, 결과가 같은지 확인해 본다.
date: 2026-12-13 10:00:00 +0900
section: programming
tags: [R, SAS, Python]
---
방문 기록에 참여자 ID가 차례대로 A, A, B, 결측, C로 들어 있다. 전체 행은 다섯 개지만 고유한 ID는 세 개다. 세 언어에서 같은 답을 얻으려면 결측을 어떻게 처리할지 먼저 정해야 한다.

예제에서는 **ID가 기록된 행만 남긴 뒤 중복을 제거**한다. 각 언어의 기본 결측 표현을 사용했다.

## R

```r
id <- c("A", "A", "B", NA_character_, "C")
n <- length(unique(id[!is.na(id)]))
stopifnot(n == 3L)
print(n)
```

여기서 바로 `length(unique(id))`를 실행하면 결측값도 하나의 값으로 남아 4가 된다.

## SAS

```sas
data visits;
  length id $1;
  do id = 'A', 'A', 'B', ' ', 'C';
    output;
  end;
run;

proc sql;
  select count(distinct id) as n_participants
  from visits
  where not missing(id);
quit;
```

문자형 ID의 빈칸을 제외하는 조건을 명시했다. 예상 결과는 3이다. 문자 목록을 순회하는 [DO 문](https://documentation.sas.com/api/docsets/lestmtsref/9.4/content/lestmtsref.pdf#page=84)과 [COUNT DISTINCT 집계](https://documentation.sas.com/api/collections/pgmsascdc/v_071/docsets/sqlproc/content/sqlproc.pdf?locale=en#page=68)는 SAS 공식 문서에서 확인할 수 있다.

## Python

```python
ids = ["A", "A", "B", None, "C"]
n = len({value for value in ids if value is not None})
assert n == 3
print(n)
```

## 집계 뒤에 남겨 둘 숫자

이 예제에서 원본은 5행, ID가 있는 기록은 4행, 고유 ID는 3개다. 세 숫자를 모두 기록하면 결측 때문에 빠진 행과 중복 때문에 줄어든 행을 구별할 수 있다.

실제 파일에 빈 문자열, 공백, 문자 그대로의 `NA`가 섞여 있다면 먼저 자료 사전에서 각 값의 의미를 확인해야 한다. 위 코드에서 R의 빈 문자열이나 Python의 공백은 결측으로 처리되지 않는다.
