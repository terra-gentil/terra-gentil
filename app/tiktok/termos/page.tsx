import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import PaginaLegal from '@/components/legal/PaginaLegal';

export const metadata: Metadata = {
  ...pageMetadata({
    title: 'Termos de uso da ferramenta para TikTok',
    description: 'Termos de uso da ferramenta interna que a Terra Gentil usa na própria conta do TikTok.',
    path: '/tiktok/termos',
  }),
  robots: { index: false, follow: true },
};

const SECOES = [
  {
    titulo: 'Para que serve',
    texto:
      'A ferramenta envia vídeos da Terra Gentil para o TikTok como rascunho e lê os números públicos da própria conta.',
  },
  {
    titulo: 'Quem pode usar',
    texto:
      'O uso é interno e restrito à conta @terragentil. A ferramenta não é vendida nem oferecida a outras pessoas.',
  },
  {
    titulo: 'Como o vídeo é publicado',
    texto:
      'A ferramenta não publica sozinha. O vídeo chega como rascunho, e o responsável pela conta revisa, completa e publica no aplicativo do TikTok.',
  },
  {
    titulo: 'Responsabilidade',
    texto:
      'A Terra Gentil responde pelo conteúdo que envia e segue os termos e as diretrizes da comunidade do TikTok. O TikTok não patrocina nem administra esta ferramenta.',
  },
  {
    titulo: 'Fim do acesso',
    texto: 'O acesso pode ser retirado a qualquer momento nas configurações da conta no TikTok.',
  },
];

export default function TermosTikTokPage() {
  return (
    <PaginaLegal
      titulo="Termos de uso"
      atualizado="28 de dezembro de 2026"
      abertura="Estes termos valem para a ferramenta que a Terra Gentil usa para cuidar da própria conta no TikTok."
      secoes={SECOES}
    />
  );
}
