# Monad Auction House

모나드 체인 위에서 누구나 NFT/토큰을 올리고 초단기 온체인 경매를 열 수 있는 프로토콜 & 프론트 서비스.

## 핵심 가치 제안

- 빠른 finality: 10초/30초/1분 라운드를 실시간 UX로 지원.
- 병렬 처리: 다수의 경매/입찰 동시 진행에도 상태 충돌 없이 최고 입찰자 갱신.
- Soft-close 안정성: 종료 직전 입찰 시 자동 연장을 지연 없이 처리.

## 자산 범위 (MVP)

- 판매 자산: ERC-721 (추후 ERC-1155 단일 수량, ERC-20 번들 확장)
- 결제 자산: Native 토큰 고정
- 경매 방식: English Auction(상향식 시간제)

## 주요 사용자

- NFT 컬렉션 발행자
- 게임·커뮤니티 프로젝트 (티켓, 권한, 스페셜 NFT)
- 트레이더/개인 홀더 (레어 NFT, 토큰 번들)

## 사용자 플로우

### 판매자

1. Monad/EVM 지갑 연결
2. 경매 올리기 → 컬렉션/토큰ID, 시작가, 최소 증분, 시작·종료 시점 입력
3. NFT `approve` 후 에스크로
4. 경매 생성 및 리스트 노출

### 입찰자

1. 리스트/상세에서 경매 선택
2. 최고 입찰·남은 시간 확인
3. 입찰 트랜잭션 실행
4. 확정 후 내 상태(최고/미달) 확인

### 정산

1. 누구나 `settle(auctionId)` 호출 가능
2. 컨트랙트가 NFT → 최고 입찰자, 토큰 → 판매자(수수료 제외) 전송
3. UI: “정산 중…” → “정산 완료”

## 화면 구성

- 메인: 진행 중 경매 리스트, 필터(컬렉션/종료 임박/고가)
- 상세: NFT 미리보기, 실시간 카운트다운, 입찰 히스토리, 입찰 버튼
- 마이 페이지: 내가 올린/입찰한 경매, 종료/정산 상태

## 테스트넷 정보

- RPC: `https://testnet-rpc.monad.xyz`
- ChainID: `10143` (`0x279F`)
- Faucet: `https://testnet.monad.xyz`
- Explorers: `https://testnet.monadexplorer.com/`, `https://monad-testnet.socialscan.io/`
- Marketplace Contract: `0x4F9916ab7aB1d14121A9297669DFb9749b3E9c3e`
- NFT Drop Contracts:
  - ERC-721: `0xc8a63B5A00F334AaFdF5cdf026eC52fa61a239ae`
  - ERC-1155: `0xc8a63B5A00F334AaFdF5cdf026eC52fa61a239ae`

## 지갑 & 스토리지 연동

- thirdweb Provider + ConnectWallet UI를 적용하여 Monad Testnet 지갑 연결을 지원합니다.
- `.env.local`에 아래 값들을 설정해야 합니다. 참고용 템플릿은 `web/env.example`에 있습니다.
  - `NEXT_PUBLIC_THIRDWEB_CLIENT_ID`: thirdweb 대시보드에서 발급한 Client ID
  - `NEXT_PUBLIC_PINATA_GATEWAY`: (선택) Pinata 게이트웨이 URL
  - `PINATA_JWT`: Pinata JWT 토큰 (서버 전용)
- `src/lib/pinata.ts`를 통해 Pinata JSON 업로드 헬퍼를 제공하므로, 이후 NFT 메타데이터 업로드나 이미지 핀을 동일한 경로에서 처리할 수 있습니다.

## 구현 계획 (초안)

1. thirdweb SDK 기반 경매 컨트랙트 템플릿 검토 및 커스터마이즈
2. Soft-close, 초단기 라운드, 병렬 입찰 요구사항을 만족하는 상태머신 설계
3. Next.js(or 선택 프레임워크) + wagmi/viem 기반 dApp 초기 세팅
4. 경매 생성/입찰/정산 플로우 연동 및 실시간 UI(카운트다운, 입찰 히스토리)
5. 테스트넷 배포 및 QA (동시 입찰, soft-close, settle 경로)
6. 모나드 퍼포먼스 체감 포인트를 강조하는 온보딩/툴팁/알림 UX

필요 시 추가 명세, 와이어프레임, 스마트컨트랙트 스펙을 이어서 작성합니다.
