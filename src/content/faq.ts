import type { Faq } from './types'

// Perguntas frequentes (Área pública /faq). Copy RASCUNHO — o dono do produto
// refina o tom. Guardrail de marca: estratégia ≠ manipulação; honestidade sobre
// limitações reais (reset de senha ainda é via suporte, não por e-mail).
export const FAQS: Faq[] = [
  {
    id: 'o-que-e',
    categoria: 'sobre',
    pergunta: 'O que é o Desafios da Paixão?',
    resposta:
      'É um app de micro-desafios de conversa: pequenos passos para você se comunicar com mais segurança, leveza e estratégia em situações amorosas — do primeiro contato ao momento de saber quando parar. Tem diagnóstico da situação, biblioteca de micro-desafios, gerador de frases, plano de 7 dias, trilhas por situação e ferramentas de acompanhamento.',
  },
  {
    id: 'e-manipulacao',
    categoria: 'sobre',
    pergunta: 'Isso é sobre manipular ou "prender" alguém?',
    resposta:
      'Não. O app ensina estratégia de comunicação, não manipulação. A ideia é você se expressar com clareza e no seu tempo, sem ansiedade — e reconhecer quando a reciprocidade não existe. Sempre que há bloqueio, pedido de espaço, alguém comprometido com outra pessoa ou desrespeito, a orientação é recuar. Seu bem-estar vem primeiro.',
  },
  {
    id: 'preciso-pagar',
    categoria: 'sobre',
    pergunta: 'Preciso pagar para usar?',
    resposta:
      'No lançamento, o acesso é gratuito. Basta criar uma conta com e-mail e senha para usar todas as áreas disponíveis hoje.',
  },
  {
    id: 'como-entrar',
    categoria: 'acesso',
    pergunta: 'Como faço para entrar?',
    resposta:
      'Você cria uma conta grátis com e-mail e senha na página de cadastro e já entra direto — não é preciso confirmar e-mail. Depois, é só usar o mesmo e-mail e senha para acessar.',
  },
  {
    id: 'esqueci-senha',
    categoria: 'acesso',
    pergunta: 'Esqueci minha senha. E agora?',
    resposta:
      'Sendo honesto sobre a fase atual: a recuperação automática de senha por e-mail ainda não está no ar. Por enquanto, o reset é feito manualmente pelo suporte — entre em contato e ajustamos seu acesso. Essa é uma limitação temporária que será resolvida em breve.',
  },
  {
    id: 'apagar-conta',
    categoria: 'acesso',
    pergunta: 'Posso apagar minha conta e meus dados?',
    resposta:
      'Sim. Em "Minha conta" existe a opção de excluir a conta. Ao confirmar, seus dados são apagados de forma definitiva (diário, progresso e demais registros), conforme a LGPD.',
  },
  {
    id: 'uso-dos-dados',
    categoria: 'privacidade',
    pergunta: 'O que vocês fazem com os meus dados?',
    resposta:
      'Coletamos o mínimo para o app funcionar (seu e-mail e o que você registra nas ferramentas). Não vendemos seus dados. Os detalhes estão na Política de Privacidade, com seus direitos garantidos pela LGPD.',
  },
  {
    id: 'diario-privado',
    categoria: 'privacidade',
    pergunta: 'Alguém vê o que eu escrevo no Diário?',
    resposta:
      'Não. O que você registra no Diário de Reciprocidade é privado da sua conta — só você tem acesso. Ninguém mais lê suas anotações.',
  },
  {
    id: 'quando-nao-insistir',
    categoria: 'seguranca',
    pergunta: 'E quando eu NÃO devo insistir?',
    resposta:
      'Quando há sinais vermelhos: a pessoa pediu espaço, sumiu de propósito ou bloqueou você; está comprometida com outra pessoa; ou houve desrespeito. Nesses casos, insistir não é estratégia — é se colocar num lugar que machuca. O diagnóstico e o checklist do app apontam essas situações e orientam a recuar. Respeitar o "não" do outro também é cuidar de você.',
  },
  {
    id: 'garante-resposta',
    categoria: 'seguranca',
    pergunta: 'O app garante que a pessoa vai me responder ou voltar?',
    resposta:
      'Não, e desconfie de quem promete isso. Ninguém controla o sentimento do outro. O que o app faz é te ajudar a comunicar melhor, no seu tempo e sem depender da resposta — e a enxergar com clareza quando vale seguir ou soltar. O resultado que importa é você se sentir bem com a forma como agiu.',
  },
]
