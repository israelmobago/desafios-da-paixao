import type { Bonus } from './types'

// Materiais bônus (área logada /bonus). Conteúdo interno RASCUNHO — o dono do
// produto refina. Sem arquivos/hospedagem externa: materiais em `texto` (lidos
// no app) + atalhos `link` para áreas existentes. Guardrail de marca em todos:
// estratégia ≠ manipulação; recuar diante de bloqueio/espaço/desrespeito.
export const BONUS: Bonus[] = [
  {
    slug: 'roteiro-reabrir-conversa',
    titulo: 'Roteiro: reabrir a conversa depois do sumiço',
    descricao: 'Um jeito leve de reaparecer sem cobrança — quando ainda faz sentido.',
    tipo: 'texto',
    corpo: [
      'Antes de qualquer mensagem, faça o teste de realidade: houve bloqueio, pedido de espaço ou desrespeito? Se sim, este roteiro não é para você agora — o movimento certo é soltar, não reabrir. Reabrir só vale quando o silêncio foi natural, não um "não" disfarçado.',
      'Se o caminho está livre, reapareça leve e sem peso. Nada de "sumiu?", "cansei de esperar" ou textão. Uma mensagem curta que retoma algo que conecta vocês funciona melhor: um assunto que ficou no ar, uma referência ao que vocês conversaram, uma pergunta genuína e fácil de responder.',
      'Mande uma vez e volte para a sua vida. Se vier reciprocidade, ótimo, siga no mesmo ritmo. Se não vier, você já tem a resposta — e ela também é sobre respeito ao seu tempo. Insistir depois de um silêncio claro não é estratégia, é ansiedade falando.',
    ],
  },
  {
    slug: 'guia-aberturas-leves',
    titulo: 'Guia: 5 aberturas leves que puxam resposta',
    descricao: 'Formas de começar uma conversa que criam curiosidade — sem parecer ensaiado.',
    tipo: 'texto',
    corpo: [
      'Uma boa abertura é curta, específica e deixa espaço para o outro responder. Evite "oi, tudo bem?" solto: ele não dá o que responder. Prefira ganchos concretos.',
      '1) Referência ao contexto: comente algo do lugar/situação onde vocês se cruzaram. 2) Pergunta de opinião fácil: peça uma recomendação simples (um lugar, uma série). 3) Observação bem-humorada: leve, nunca às custas do outro. 4) Retomada: puxe um assunto que ficou no ar. 5) Convite baixo compromisso: algo pequeno e sem pressão.',
      'Regra de ouro: uma mensagem, uma ideia. Mandou, respirou, seguiu. A leveza vem de você não depender da resposta para ficar bem.',
    ],
  },
  {
    slug: 'roteiro-primeiro-encontro',
    titulo: 'Roteiro: primeiro encontro sem ansiedade',
    descricao: 'Como conduzir o clima antes, durante e depois — no seu tempo.',
    tipo: 'texto',
    corpo: [
      'Antes: combine algo simples e com hora para acabar (um café, uma caminhada). Encontro curto tira a pressão de "dar certo" e deixa gostinho de quero mais. Não invista horas montando um roteiro perfeito — invista em chegar tranquila.',
      'Durante: escute mais do que fala e observe reciprocidade. A pessoa pergunta de volta? Sustenta o assunto? Demonstra interesse? Isso vale mais do que qualquer frase decorada. Você está avaliando o outro tanto quanto sendo avaliada.',
      'Depois: se foi bom, um "gostei de hoje" sincero basta — sem análise minuto a minuto no celular. Se o interesse claramente não é mútuo, respeite o sinal e siga. Você merece quem retribui com a mesma vontade.',
    ],
  },
  {
    slug: 'quando-soltar',
    titulo: 'Quando soltar: sinais de que não vale insistir',
    descricao: 'O bônus mais importante — reconhecer a hora de cuidar de você primeiro.',
    tipo: 'texto',
    corpo: [
      'Nenhuma técnica de conversa se aplica quando há sinal vermelho. Se a pessoa pediu espaço, sumiu de propósito, bloqueou você, está comprometida com outra pessoa ou houve desrespeito, o movimento estratégico é um só: recuar. Insistir aí não reconquista ninguém — só machuca você.',
      'Desconfie da ideia de "só mais uma tentativa". Ela costuma ser ansiedade fantasiada de esperança. Reciprocidade não se arranca; ela aparece ou não. Quando não aparece, soltar é a escolha madura — e libera espaço para quem vai retribuir.',
      'Cuidar de você vem antes de qualquer conquista. Se precisar, use o Diagnóstico e o Checklist do app: eles existem justamente para apontar esses sinais quando a emoção embaça a visão.',
    ],
  },
  {
    slug: 'atalho-biblioteca',
    titulo: 'Atalho: Biblioteca de micro-desafios',
    descricao: 'Volte rápido aos 7 micro-desafios com passo a passo e frases prontas.',
    tipo: 'link',
    href: '/biblioteca',
  },
  {
    slug: 'atalho-gerador',
    titulo: 'Atalho: Gerador de frases',
    descricao: 'Monte a mensagem certa para o momento em poucos toques.',
    tipo: 'link',
    href: '/gerador',
  },
]
