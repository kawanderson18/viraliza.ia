export const categories = ["Todos", "Humor", "Pets", "Fantasia", "Anime", "Negócios", "Efeitos"] as const;
export type Category = (typeof categories)[number];

export interface VideoIdea {
  id: string;
  title: string;
  category: Exclude<Category, "Todos">;
  style: string;
  alt: string;
  tool: string;
  duration: number;
  prompt: string;
}

// Each id pairs a WebP cover with its matching portrait MP4.
export const videos: VideoIdea[] = [
  {
    id: "gato",
    title: "O gato CEO",
    category: "Pets",
    style: "Animação 3D",
    alt: "Gato laranja de terno e óculos escuros em uma sala de reuniões",
    tool: "Veo 3",
    duration: 8,
    prompt: "Vertical 9:16 cinematic 3D animation. A fluffy orange tabby cat in a navy pinstripe suit and red tie sits at a glass desk in a high-rise office. He tilts his head, raises an eyebrow and peers over his sunglasses. Golden rim lighting, shallow depth of field, slow push-in.",
  },
  {
    id: "anime",
    title: "Café em Tóquio",
    category: "Anime",
    style: "Anime",
    alt: "Jovem de fones vermelhos com um café diante de uma janela com gotas de chuva",
    tool: "Kling",
    duration: 8,
    prompt: "Vertical 9:16 hand-drawn anime scene. A young woman wearing red headphones holds a cup of coffee on a rainy night bus through Tokyo. A gentle breeze moves her dark hair. Neon pink and blue reflections pass over her face as raindrops roll down the window.",
  },
  {
    id: "dino",
    title: "Delivery jurássico",
    category: "Humor",
    style: "Cartoon",
    alt: "Pequeno dinossauro verde de capacete levando uma pizza em uma moto vermelha",
    tool: "Veo 3",
    duration: 8,
    prompt: "Vertical 9:16 playful 3D cartoon. A smiling green baby T-rex in a glossy red helmet delivers a pizza on a red scooter along a sunny seaside street. Palm trees fly past in the background. Dynamic camera tracking backwards in front of the scooter, warm golden light.",
  },
  {
    id: "onda",
    title: "Onda cósmica",
    category: "Efeitos",
    style: "Surreal",
    alt: "Uma onda azul se transforma em galáxia sobre um surfista ao luar",
    tool: "Sora",
    duration: 6,
    prompt: "Vertical 9:16 surreal shot of a surfer riding a gigantic turquoise ocean wave under a full moon. The foam of the curling wave rises up and morphs into a spiral galaxy in the night sky. Bright stars, weightless water droplets, fluid camera movement.",
  },
  {
    id: "robo",
    title: "O robô barista",
    category: "Humor",
    style: "Realista",
    alt: "Robô com olhos luminosos azuis oferecendo um cappuccino com um coração na espuma",
    tool: "Sora",
    duration: 8,
    prompt: "Vertical 9:16 cinematic shot in a cozy coffee shop. A friendly chrome robot barista with bright blue smiling eyes tilts its head and offers a turquoise cup of cappuccino to the camera. Steam rises above the heart-shaped latte art. Warm bokeh and soft reflections.",
  },
  {
    id: "danca",
    title: "O rei da pista",
    category: "Humor",
    style: "Quadrinhos",
    alt: "Homem de bigode e óculos escuros dançando em uma cena de quadrinhos",
    tool: "Kling",
    duration: 5,
    prompt: "Vertical 9:16 pop-art comic book animation of a middle-aged man in dark sunglasses and a beige retro polo shirt. He breaks into an exaggerated disco dance in a busy shopping mall. The crowd turns to watch. Bold ink outlines, halftone print textures, rhythmic zooms.",
  },
  {
    id: "espelho",
    title: "Um salto até 1950",
    category: "Efeitos",
    style: "Retrô",
    alt: "Atriz com um vestido vermelho atravessando um espelho de moldura dourada",
    tool: "Runway",
    duration: 6,
    prompt: "Vertical 9:16 film shot. A woman in a red dress from the 1950s reaches through an antique mirror. The black-and-white room behind her turns to vivid color as the glass ripples like water around her hand. Retro film grain, cinematic vanity lights, floating crystal dust.",
  },
  {
    id: "dragao",
    title: "O dragão de giz",
    category: "Fantasia",
    style: "Ilustração",
    alt: "Um dragão de giz turquesa sai da parede acima de um menino em uma rua estreita",
    tool: "Runway",
    duration: 6,
    prompt: "Vertical 9:16 mixed-media animation. A turquoise chalk dragon painted on an old concrete wall comes to life and floats above a narrow street at dusk. A young boy looks up in awe. Luminous hand-drawn strokes and drifting particles of chalk dust, cinematic upward camera tilt.",
  },
  {
    id: "retrato",
    title: "O retrato ganhou vida",
    category: "Fantasia",
    style: "Animação 3D",
    alt: "Menino de cabelo castanho se debruça para fora de uma foto com os avós",
    tool: "Kling",
    duration: 5,
    prompt: "Vertical 9:16 3D animated film. A vintage family portrait of a freckled boy in a blue shirt and his grandparents comes alive. He leans out of the ornate golden frame, blinks and looks around in surprise. Dust particles glow in nostalgic amber light.",
  },
  {
    id: "sushi",
    title: "Cidade de sushi",
    category: "Fantasia",
    style: "Miniatura",
    alt: "Prédios feitos de sushi formam uma cidade à beira do mar ao pôr do sol",
    tool: "Sora",
    duration: 10,
    prompt: "Vertical 9:16 aerial drone shot over a futuristic miniature city made entirely of sushi rolls. Salmon skyscrapers, rice towers, glistening roe and tiny streets lined with nori. A river flows into a pink sunset. Tilt-shift miniature effect, smooth forward flight, detailed textures.",
  },
  {
    id: "carro",
    title: "Corrida de blocos",
    category: "Efeitos",
    style: "Stop motion",
    alt: "Carrinho vermelho de blocos atravessa uma rua iluminada por letreiros de neon",
    tool: "Veo 3",
    duration: 7,
    prompt: "Vertical 9:16 stop-motion race. A miniature red sports car made of toy construction bricks speeds along a rainy Tokyo street at night. Magenta and cyan neon lights streak over wet asphalt. Front three-quarter angle, low tracking shot, splashing water.",
  },
  {
    id: "cadeira",
    title: "Design em movimento",
    category: "Negócios",
    style: "Produto",
    alt: "Cadeira de madeira e couro com peças suspensas no ar em um estúdio iluminado",
    tool: "Veo 3",
    duration: 5,
    prompt: "Vertical 9:16 minimalist product film. A wooden lounge chair with terracotta cushions assembles itself in mid-air, piece by piece. The legs click into place and the finished chair lands softly on the white studio floor. Warm window light and soft shadows, gentle camera orbit.",
  },
];

export const steps = [
  { title: "Escolha o vídeo", desc: "Explore o pack e escolha uma cena que combine com o seu perfil." },
  { title: "Baixe ou personalize", desc: "Use o vídeo pronto ou copie o prompt para criar outra versão na ferramenta de IA indicada." },
  { title: "Publique nas suas redes", desc: "Escolha uma legenda do pack e poste no Reels, TikTok ou Shorts." },
];

export const bonuses = [
  { title: "Calendário de 30 dias", desc: "Uma sugestão de vídeo para cada dia do mês.", value: "R$ 47" },
  { title: "50 legendas prontas", desc: "Frases de abertura para usar no vídeo ou na descrição.", value: "R$ 37" },
  { title: "Guia de edição no CapCut", desc: "Passo a passo para adicionar texto, música e transições.", value: "R$ 57" },
  { title: "40 trilhas sonoras", desc: "Músicas e efeitos para dar ritmo aos seus vídeos.", value: "R$ 27" },
];

export const faqs = [
  {
    q: "Preciso ter experiência com IA?",
    a: "Não. Você pode baixar os vídeos e publicar sem abrir uma ferramenta de IA. Os prompts são opcionais, para quem quiser criar outras versões.",
  },
  {
    q: "Em quais redes sociais posso postar?",
    a: "Os vídeos são verticais, no formato 9:16, ideal para Instagram Reels, TikTok e YouTube Shorts. Consulte as regras de cada plataforma sobre a identificação de conteúdo feito com IA.",
  },
  {
    q: "Como uso os prompts?",
    a: "Abra uma prévia, toque em Copiar prompt e cole o texto em uma ferramenta de vídeo, como Veo, Sora, Kling ou Runway. Você pode trocar o personagem e o cenário. Os resultados variam, e essas ferramentas podem cobrar pela geração.",
  },
  {
    q: "Posso usar os vídeos em perfis de clientes?",
    a: "Sim, você pode publicar os vídeos no seu perfil ou no de clientes. A licença não permite revender ou redistribuir o pack como produto.",
  },
  {
    q: "O acesso é vitalício?",
    a: "Sim. O pagamento é único e o acesso ao pack não tem mensalidade.",
  },
  {
    q: "Como funciona a garantia de 7 dias?",
    a: "Você tem 7 dias após a compra para solicitar o reembolso integral pelo canal de atendimento indicado no comprovante de pagamento.",
  },
];