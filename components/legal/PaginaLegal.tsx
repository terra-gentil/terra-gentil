import type { ReactNode } from 'react';
import { CONTACT_EMAIL } from '@/lib/constants';

export interface SecaoLegal {
  titulo: string;
  texto: ReactNode;
}

interface Props {
  titulo: string;
  atualizado: string;
  abertura: string;
  secoes: SecaoLegal[];
}

/** Página curta de texto legal: título, data, abertura e seções, com o contato no fim. */
export default function PaginaLegal({ titulo, atualizado, abertura, secoes }: Props) {
  return (
    <section className="tp-hero">
      <div className="tp-hero-inner">
        <div className="tp-hero-eyebrow">Ferramenta Terra Gentil para TikTok</div>
        <h1 className="tp-hero-title">{titulo}</h1>
        <div style={{ maxWidth: 720, margin: '32px auto 0', textAlign: 'left', lineHeight: 1.7, fontSize: 18 }}>
          <p>Última atualização: {atualizado}</p>
          <p style={{ marginTop: 16 }}>{abertura}</p>
          {secoes.map((s) => (
            <div key={s.titulo} style={{ marginTop: 32 }}>
              <h2 style={{ fontSize: 24, fontWeight: 700, marginBottom: 8 }}>{s.titulo}</h2>
              <p>{s.texto}</p>
            </div>
          ))}
          <div style={{ marginTop: 32 }}>
            <h2 style={{ fontSize: 24, fontWeight: 700, marginBottom: 8 }}>Contato</h2>
            <p>
              Dúvidas ou pedidos: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
