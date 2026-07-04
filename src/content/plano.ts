import type { DiaPlano } from './types'

// A trilha diária da Área 5 (Plano de 7 Dias): sai do diagnóstico, passa pelo
// ajuste de postura, encosta nos primeiros micro-desafios e termina numa
// decisão consciente. Conteúdo estático puro (Regra 1) — a lógica de progresso
// vive em `src/lib/plano.ts`. Guardrail de marca: em todo dia a orientação é
// recolher a energia e ler o padrão, nunca insistir ou manipular.
export const PLANO: DiaPlano[] = [
  {
    dia: 1,
    titulo: 'Onde você está',
    foco: 'Diagnóstico honesto da situação',
    descricao:
      'Antes de agir, é preciso enxergar o cenário sem filtro do desejo. Um retrato sincero do que existe hoje evita gastar energia num caminho que já deu sinal de fechado.',
    tarefa:
      'Faça o Diagnóstico da Situação e anote a cor que apareceu — verde, amarela ou vermelha. Se veio vermelha, o plano é recolher e cuidar de você; não force os próximos dias.',
  },
  {
    dia: 2,
    titulo: 'Baixar a ansiedade',
    foco: 'Ajuste de postura: soltar a urgência',
    descricao:
      'A pressa de resolver entrega insegurança e empurra ele para longe. Hoje o trabalho é interno: reconhecer a ansiedade sem obedecer a ela.',
    tarefa:
      'Escolha uma coisa que você faria hoje por ansiedade (mandar mensagem, checar o online, cobrar) e não faça. Observe a vontade passar sem agir.',
  },
  {
    dia: 3,
    titulo: 'Voltar para a sua vida',
    foco: 'Ajuste de postura: reconstruir o próprio centro',
    descricao:
      'Seu valor não depende da resposta dele. Quando a sua vida está cheia, a espera deixa de doer e a sua presença fica naturalmente mais atraente.',
    tarefa:
      'Marque um compromisso só seu para esta semana — algo que te dá prazer ou orgulho — e comece a organizar hoje.',
  },
  {
    dia: 4,
    titulo: 'O primeiro movimento leve',
    foco: 'Primeiro micro-desafio, sem peso',
    descricao:
      'Com a postura ajustada, dá para reabrir a conversa por estratégia, não por carência. A meta é um gancho leve, que não cobra resposta imediata.',
    tarefa:
      'Escolha na Biblioteca um micro-desafio de reaproximação leve e use uma das frases prontas. Envie uma vez só e siga a sua vida.',
  },
  {
    dia: 5,
    titulo: 'Ler a reciprocidade',
    foco: 'Micro-desafio + observação da troca',
    descricao:
      'Um movimento seu só significa algo pela resposta que ele devolve. Hoje você observa se há troca de verdade ou se está puxando sozinha.',
    tarefa:
      'Registre no Diário de Reciprocidade como foi a resposta dele ao movimento de ontem. Deixe o dado falar antes de concluir qualquer coisa.',
  },
  {
    dia: 6,
    titulo: 'Presença sem pressão',
    foco: 'Micro-desafio de presença',
    descricao:
      'Marcar presença é diferente de perseguir. Um toque leve mostra interesse sem entregar o controle da situação para ele.',
    tarefa:
      'Use um micro-desafio de presença (um comentário, uma referência a algo dele) e pare aí. Não emende com cobrança nem com textão.',
  },
  {
    dia: 7,
    titulo: 'A decisão',
    foco: 'Ler o padrão e escolher com consciência',
    descricao:
      'Sete dias dão material suficiente para uma decisão de estratégia, não de impulso. Reciprocidade se percebe: se ela apareceu, siga leve; se não, recolha com dignidade.',
    tarefa:
      'Releia o padrão do seu Diário e decida o próximo passo: seguir investindo no ritmo dele, ou redirecionar a sua energia para onde há troca.',
  },
]
