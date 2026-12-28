import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import PaginaLegal from '@/components/legal/PaginaLegal';

export const metadata: Metadata = {
  ...pageMetadata({
    title: 'Privacidade da ferramenta para TikTok',
    description: 'Quais dados a ferramenta interna da Terra Gentil para TikTok lê, onde ficam e como apagar.',
    path: '/tiktok/privacidade',
  }),
  robots: { index: false, follow: true },
};

const SECOES = [
  {
    titulo: 'O que a ferramenta lê',
    texto:
      'Somente dados da conta que autoriza o acesso, a @terragentil: identificador, nome, foto e descrição do perfil, totais de seguidores, curtidas e vídeos, e a lista de vídeos públicos com seus números.',
  },
  {
    titulo: 'O que a ferramenta envia',
    texto: 'Vídeos da própria Terra Gentil, que chegam ao TikTok como rascunho.',
  },
  {
    titulo: 'Onde os dados ficam',
    texto:
      'A chave de acesso fica só no computador do responsável pela conta. Os números do canal e o registro dos envios ficam nesse computador e em um repositório privado da Terra Gentil no GitHub.',
  },
  {
    titulo: 'O que não fazemos',
    texto:
      'Não vendemos dados, não usamos para publicidade e não coletamos dados de seguidores nem de quem assiste aos vídeos.',
  },
  {
    titulo: 'Como retirar o acesso e apagar',
    texto:
      'O acesso pode ser retirado nas configurações da conta no TikTok. Para apagar os dados guardados, basta escrever para o contato abaixo.',
  },
];

export default function PrivacidadeTikTokPage() {
  return (
    <PaginaLegal
      titulo="Política de privacidade"
      atualizado="28 de dezembro de 2026"
      abertura="Esta página explica quais dados são tratados pela ferramenta que a Terra Gentil usa na própria conta do TikTok."
      secoes={SECOES}
    />
  );
}
