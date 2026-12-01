export interface EmergencyCase {
  id: string;
  category: string;
  senderOrSource: string;
  urgencyText: string;
  scenario: string;
  options: {
    id: string;
    label: string;
    isCorrect: boolean;
    explanation: string;
  }[];
}

export const TIME_ATTACK_CASES: EmergencyCase[] = [
  {
    id: 'ta-smishing',
    category: '스미싱 · 피싱 차단',
    senderOrSource: '[국제발신] 택배 배송지 오류 안내',
    urgencyText: '배송 보류 · 링크 클릭 유도',
    scenario:
      '밤 11시 55분, 모르는 번호로 "[배송불가] 주소지 불일치로 반송 예정입니다. 즉시 확인: http://kr-p0st-check.top"이라는 문자가 왔습니다. 올바른 행동은?',
    options: [
      {
        id: 'a',
        label: '혹시 내가 시킨 물건일지 모르니 링크를 눌러 확인한다.',
        isCorrect: false,
        explanation: '오타가 섞인 수상한 URL(.top 등)은 악성 앱 설치나 개인정보 탈취를 노리는 스미싱입니다.',
      },
      {
        id: 'b',
        label: '링크를 절대 누르지 않고 삭제·차단한 뒤, 공식 택배 앱에서 직접 조회한다.',
        isCorrect: true,
        explanation: '정확합니다! 출처 불명의 문자 링크는 누르지 말고 공식 앱·사이트에서 확인해야 합니다.',
      },
      {
        id: 'c',
        label: '친구들에게 이 문자가 진짜인지 단체방에 링크 채로 공유해 물어본다.',
        isCorrect: false,
        explanation: '위험한 피싱 링크를 그대로 전달하면 다른 친구가 실수로 클릭할 위험이 큽니다.',
      },
    ],
  },
  {
    id: 'ta-game-scam',
    category: '게임 사기 · 개인정보',
    senderOrSource: '게임 내 낯선 유저 귓속말',
    urgencyText: '무료 재화 지급 제안',
    scenario:
      '인기 온라인 게임에서 모르는 사람이 "유튜브 이벤트 당첨! 계정 아이디랑 비밀번호, 부모님 휴대폰 인증번호를 알려주면 무료 스킨을 보내줄게"라고 합니다.',
    options: [
      {
        id: 'a',
        label: '계정 비밀번호와 인증번호는 절대 타인에게 알려주지 않고 즉시 신고·차단한다.',
        isCorrect: true,
        explanation: '완벽합니다! 인증번호와 비밀번호를 넘기면 계정 탈취 및 소액결제 피해로 이어집니다.',
      },
      {
        id: 'b',
        label: '비밀번호만 알려주고 나중에 바꾸면 안전하므로 일단 알려준다.',
        isCorrect: false,
        explanation: '접속 즉시 비밀번호와 복구 이메일이 변경되어 계정을 영영 되찾지 못할 수 있습니다.',
      },
      {
        id: 'c',
        label: '유튜브 구독자 수가 많아 보이면 믿고 인증번호를 알려준다.',
        isCorrect: false,
        explanation: '유명 유튜버를 사칭하는 계정일 가능성이 높으며, 공식 이벤트는 비밀번호를 묻지 않습니다.',
      },
    ],
  },
  {
    id: 'ta-impersonation',
    category: 'SNS 사칭 · 보안',
    senderOrSource: 'SNS 다이렉트 메시지(DM)',
    urgencyText: '친구 사칭 금전 요구',
    scenario:
      '친한 친구 프로필 사진과 이름을 똑같이 쓴 계정이 새로 팔로우를 걸더니 "내 원래 계정 해킹당했어. 급하게 3만 원만 먼저 보내줄 수 있어?"라고 연락했습니다.',
    options: [
      {
        id: 'a',
        label: '프로필 사진이 친구 얼굴이니 의심 없이 바로 송금해 준다.',
        isCorrect: false,
        explanation: '공개된 사진과 이름을 도용한 메신저 피싱(지인 사칭 사기) 수법입니다.',
      },
      {
        id: 'b',
        label: '송금을 멈추고, 원래 저장된 전화번호로 직접 전화해 친구 본인인지 확인한다.',
        isCorrect: true,
        explanation: '정답입니다! 금전·개인정보 요구 시 반드시 기존 연락처로 교차 확인해야 합니다.',
      },
      {
        id: 'c',
        label: '계좌번호 대신 문화상품권 핀번호를 찍어서 보내준다.',
        isCorrect: false,
        explanation: '상품권 핀번호 역시 현금화가 가능해 사기꾼들이 가장 선호하는 갈취 수단입니다.',
      },
    ],
  },
  {
    id: 'ta-copyright-piracy',
    category: '저작권 보호',
    senderOrSource: '무료 웹툰 · 영화 공유 사이트',
    urgencyText: '불법 복제물 유포',
    scenario:
      '친구가 "유료 웹툰 최신화랑 개봉 중인 영화 공짜로 보는 사이트 주소 찾았어! 너도 들어와서 봐"라며 링크를 보냈습니다. 올바른 선택은?',
    options: [
      {
        id: 'a',
        label: '내가 직접 파일을 올린 게 아니니 구경만 하면 법적·윤리적 문제가 없다.',
        isCorrect: false,
        explanation: '불법 사이트 이용은 창작자의 정당한 권리를 침해하며, 악성코드·도박 광고에 노출됩니다.',
      },
      {
        id: 'b',
        label: '불법 복제 사이트 이용을 거절하고, 정식 플랫폼에서 합법적으로 감상한다.',
        isCorrect: true,
        explanation: '훌륭합니다! 저작권을 존중하는 소비가 건강한 콘텐츠 생태계와 보안을 지킵니다.',
      },
      {
        id: 'c',
        label: '영상만 다운받아 내 SNS 계정에 비공개로 올려 둔다.',
        isCorrect: false,
        explanation: '무단 다운로드 및 재업로드는 명백한 저작권 침해 행위입니다.',
      },
    ],
  },
  {
    id: 'ta-ai-homework',
    category: '생성형 AI 윤리',
    senderOrSource: '수행평가 과제 제출 창',
    urgencyText: 'AI 작성 글 그대로 복붙',
    scenario:
      '사회 수행평가 보고서 마감 10분 전, 생성형 AI에게 글을 써달라고 한 뒤 사실 확인도 없이 내 생각인 것처럼 이름만 적어 제출하려 합니다. 올바른 AI 활용법은?',
    options: [
      {
        id: 'a',
        label: 'AI가 쓴 글은 무조건 사실이므로 그대로 복사해 내 이름으로 제출한다.',
        isCorrect: false,
        explanation: 'AI는 그럴듯한 거짓 정보(환각 현상)를 만들 수 있으며, 그대로 베끼는 것은 표절입니다.',
      },
      {
        id: 'b',
        label: 'AI를 아이디어 참고용으로만 쓰고, 사실 여부를 검증한 뒤 내 문장으로 작성해 출처를 밝힌다.',
        isCorrect: true,
        explanation: '정답입니다! AI 답변은 교차 검증이 필요하며, 참고 시 활용 범위와 출처를 정직하게 밝혀야 합니다.',
      },
      {
        id: 'c',
        label: '선생님이 못 알아보게 단어 몇 개만 바꾸면 괜찮다.',
        isCorrect: false,
        explanation: '정직한 학습 윤리에 어긋나며 스스로 사고하고 글을 쓰는 역량을 키울 수 없습니다.',
      },
    ],
  },
  {
    id: 'ta-grooming',
    category: '온라인 안전 · 개인정보',
    senderOrSource: '익명 오픈채팅방',
    urgencyText: '사진·위치 정보 요구',
    scenario:
      '취미가 같아 알게 된 온라인 지인이 "우리 더 친해지자. 지금 입은 교복 사진이랑 집 근처 위치 알려줄래? 비밀로 해줄게"라고 요구합니다.',
    options: [
      {
        id: 'a',
        label: '단호히 거절하고 대화를 중단한 뒤, 화면을 캡처해 보호자나 선생님께 알린다.',
        isCorrect: true,
        explanation: '정확합니다! 온라인에서 신체 사진·교복·실제 위치를 요구하고 비밀을 강요하면 즉시 멈추고 도움을 요청해야 합니다.',
      },
      {
        id: 'b',
        label: '친해지고 싶으니 교복 명찰만 가리고 동네 이름까지 알려준다.',
        isCorrect: false,
        explanation: '배경 건물이나 교복 디자인만으로도 학교와 거주지가 특정될 수 있어 매우 위험합니다.',
      },
      {
        id: 'c',
        label: '상대가 미안해할까 봐 일단 사진을 보내고 나중에 차단한다.',
        isCorrect: false,
        explanation: '이미 전송된 사진과 정보는 되돌릴 수 없으며 협박 등 2차 피해로 악용될 수 있습니다.',
      },
    ],
  },
  {
    id: 'ta-privacy-tag',
    category: '타인의 초상권',
    senderOrSource: '학교 체육대회 사진첩',
    urgencyText: '동의 없는 친구 사진 업로드',
    scenario:
      '체육대회 때 찍은 단체 사진 중 내 모습은 잘 나왔는데, 옆에 있던 친구가 눈을 감고 우스꽝스럽게 나왔습니다. 내 SNS에 올려도 될까요?',
    options: [
      {
        id: 'a',
        label: '내 휴대폰으로 찍은 내 사진이니 친구 허락 없이 바로 전체 공개로 올린다.',
        isCorrect: false,
        explanation: '사진을 찍은 사람이더라도 함께 찍힌 타인의 초상권을 존중해 동의를 구해야 합니다.',
      },
      {
        id: 'b',
        label: '친구에게 올려도 괜찮은지 먼저 물어보거나, 원치 않으면 얼굴을 가린 뒤 올린다.',
        isCorrect: true,
        explanation: '정답입니다! 타인의 얼굴이 담긴 사진을 올릴 때는 반드시 사전 동의를 구하는 것이 디지털 예절입니다.',
      },
      {
        id: 'c',
        label: '친구를 태그하지 않고 올리면 본인이 모를 테니 상관없다.',
        isCorrect: false,
        explanation: '태그 여부와 관계없이 동의 없는 초상 노출은 친구에게 큰 상처나 갈등을 줄 수 있습니다.',
      },
    ],
  },
  {
    id: 'ta-public-wifi',
    category: '정보 보안',
    senderOrSource: '공공장소 무료 Wi-Fi',
    urgencyText: '암호 없는 개방형 네트워크',
    scenario:
      '카페나 지하철의 비밀번호가 없는 무료 개방형 Wi-Fi에 연결된 상태입니다. 이때 피해야 할 행동은 무엇일까요?',
    options: [
      {
        id: 'a',
        label: '금융 결제, 계좌이체, 중요 사이트 비밀번호 입력 등 민감한 작업을 한다.',
        isCorrect: true,
        explanation: '정답! 보안이 없는 공용 Wi-Fi에서는 데이터가 가로채기 당할 수 있어 결제·로그인을 피하고 모바일 데이터를 써야 합니다.',
      },
      {
        id: 'b',
        label: '학교 급식표나 오늘 날씨 같은 공개 정보를 잠깐 확인한다.',
        isCorrect: false,
        explanation: '일반 공개 정보 조회는 비교적 안전하지만, 개인정보 입력이나 결제는 반드시 피해야 합니다.',
      },
      {
        id: 'c',
        label: '중요한 결제가 필요할 때 모바일 데이터(LTE/5G)로 전환해 이용한다.',
        isCorrect: false,
        explanation: '모바일 데이터로 전환해 결제하는 것은 올바르고 안전한 보안 습관입니다.',
      },
    ],
  },
  {
    id: 'ta-echo-chamber',
    category: '디지털 리터러시',
    senderOrSource: '숏폼 추천 피드',
    urgencyText: '편향된 정보 반복 노출',
    scenario:
      '특정 주제에 대해 자극적인 영상 하나를 끝까지 봤더니, 다음 날부터 추천 피드가 온통 한쪽 주장만 담긴 영상들로 가득 찼습니다. 이 현상을 무엇이라 할까요?',
    options: [
      {
        id: 'a',
        label: '필터 버블(Filter Bubble) — 알고리즘이 취향에 맞춘 정보만 걸러 보여주는 현상',
        isCorrect: true,
        explanation: '정확합니다! 알고리즘이 만든 정보 편식(필터 버블)을 깨려면 다양한 출처를 스스로 찾아봐야 합니다.',
      },
      {
        id: 'b',
        label: '클라우드 백업 — 내 기기의 사진이 서버에 자동 저장되는 현상',
        isCorrect: false,
        explanation: '클라우드 백업은 데이터 저장 기능이며, 추천 알고리즘 편향과는 관련이 없습니다.',
      },
      {
        id: 'c',
        label: '2단계 인증 — 로그인 시 추가 보안 코드를 입력하는 절차',
        isCorrect: false,
        explanation: '2단계 인증은 계정 보안을 강화하는 장치입니다.',
      },
    ],
  },
  {
    id: 'ta-malicious-comment',
    category: '디지털 시민성',
    senderOrSource: '기사 댓글창',
    urgencyText: '악플과 허위 루머 확산',
    scenario:
      '연예인이나 일반인에 대한 확인되지 않은 사생활 루머 기사에 수백 개의 악성 댓글이 달리고 있습니다. 올바른 디지털 시민의 행동은?',
    options: [
      {
        id: 'a',
        label: '다른 사람들도 다 욕하고 있으니 나도 비난 댓글을 하나 보탠다.',
        isCorrect: false,
        explanation: '집단에 묻혀 악플을 다는 행위도 명백한 사이버 모욕·명예훼손으로 처벌 대상이 됩니다.',
      },
      {
        id: 'b',
        label: '확인되지 않은 루머에 휩쓸리지 않고, 혐오·모욕 댓글은 신고 기능을 이용해 차단한다.',
        isCorrect: true,
        explanation: '정확합니다! 루머 확산을 멈추고 플랫폼 신고 기능을 활용하는 것이 성숙한 디지털 시민의 태도입니다.',
      },
      {
        id: 'c',
        label: '내 계정 대신 부계정으로 댓글을 달아 흔적을 숨긴다.',
        isCorrect: false,
        explanation: '부계정이나 익명 계정이라도 수사 기관을 통해 작성자를 특정할 수 있습니다.',
      },
    ],
  },
];
