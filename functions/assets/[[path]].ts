// 없는 빌드 에셋은 404 로 답한다.
// Pages 는 없는 경로에 index.html 을 200 으로 돌려주는데(SPA 폴백), _headers 의 /assets/* 1년 캐시가 그 응답에도 붙는다.
// 배포 직후 새 에셋이 아직 없는 몇 초 사이에 요청이 오면 HTML 이 JS·CSS 주소로 엣지와 브라우저에 1년간 캐시돼 화면이 깨진다 (2026-12-01 실제 장애)
export const onRequest = async ({
  next,
}: {
  next(): Promise<Response>
}): Promise<Response> => {
  const res = await next()
  if (!res.headers.get('content-type')?.startsWith('text/html')) return res
  return new Response('Not found', {
    status: 404,
    headers: { 'Cache-Control': 'no-store' },
  })
}
