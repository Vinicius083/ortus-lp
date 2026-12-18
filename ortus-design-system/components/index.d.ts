import type * as React from 'react';

export type Tom = 'destaque' | 'neutro';
export type Estado = 'info' | 'sucesso' | 'atencao' | 'erro';

/** Botão. `fill` ou `stroke`; no hover, o fill laranja ganha glow de Primeiro Sol para todos os lados; o stroke vira fill com a própria cor a 15% (`destaque-15` ou `contraste-15`), sem glow. */
export interface BotaoProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'type'> {
  /** `fill` (preenchido, padrão) ou `stroke` (contorno). */
  variante?: 'fill' | 'stroke';
  /** `destaque` (Primeiro Sol, padrão) ou `neutro` (cor de texto do tema). */
  tom?: Tom;
  /** `p` 32px, `m` 40px (padrão), `g` 48px de altura. */
  tamanho?: 'p' | 'm' | 'g';
  /** Ícone de 16px antes do texto (use `Ortus.Icones` ou um SVG em `currentColor`). */
  iconeInicio?: React.ReactNode;
  /** Ícone de 16px depois do texto. */
  iconeFim?: React.ReactNode;
  /** Ocupa toda a largura do contêiner. */
  larguraTotal?: boolean;
  /** Com `href`, renderiza um link com aparência de botão. */
  href?: string;
  type?: 'button' | 'submit' | 'reset';
  /** Só para documentação: `"hover"` mostra o estado de hover sem o mouse. */
  'data-forcar'?: 'hover';
  children?: React.ReactNode;
}
export declare function Botao(props: BotaoProps): React.ReactElement;

interface CampoBase {
  /** Rótulo acima do campo, em caixa-alta (estilo `rotulo`). */
  rotulo?: React.ReactNode;
  /** Texto de ajuda abaixo do campo (estilo `legenda`). */
  ajuda?: React.ReactNode;
  /** Mensagem de erro: marca o campo como inválido e aparece com o ícone de erro. */
  erro?: React.ReactNode;
}

/** Campo de texto de uma linha, 48px de altura. */
export interface CampoTextoProps extends CampoBase, React.InputHTMLAttributes<HTMLInputElement> {}
export declare function CampoTexto(props: CampoTextoProps): React.ReactElement;

/** Select nativo com a seta da Ortus. */
export interface CampoSelectProps extends CampoBase, React.SelectHTMLAttributes<HTMLSelectElement> {
  /** Opções: texto simples ou `{ valor, rotulo, disabled }`. Também aceita `<option>` como filhos. */
  opcoes?: Array<string | { valor: string; rotulo?: string; disabled?: boolean }>;
  /** Primeira opção, vazia e desabilitada, mostrada até a pessoa escolher. */
  placeholder?: string;
}
export declare function CampoSelect(props: CampoSelectProps): React.ReactElement;

/** Área de texto de várias linhas, redimensionável na vertical. */
export interface AreaTextoProps extends CampoBase, React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  /** Número de linhas visíveis (padrão 4). */
  linhas?: number;
}
export declare function AreaTexto(props: AreaTextoProps): React.ReactElement;

interface EscolhaBase extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  /** Texto ao lado do controle (ou use `children`). */
  rotulo?: React.ReactNode;
  /** Linha de ajuda abaixo do texto. */
  ajuda?: React.ReactNode;
  children?: React.ReactNode;
}
/** Checkbox de 20px. Marcado em `texto`, com o check em `fundo`. */
export interface CheckboxProps extends EscolhaBase {
  /** Estado misto (parte dos itens marcados). */
  indeterminado?: boolean;
}
export declare function Checkbox(props: CheckboxProps): React.ReactElement;

/** Rádio de 20px. Agrupe com `GrupoEscolhas` e o mesmo `name`. */
export interface RadioProps extends EscolhaBase {}
export declare function Radio(props: RadioProps): React.ReactElement;

/** Switch de 40 × 24px, para ligar e desligar algo na hora. */
export interface SwitchProps extends EscolhaBase {}
export declare function Switch(props: SwitchProps): React.ReactElement;

/** Fieldset com legenda em estilo `rotulo`, para checkboxes, rádios e switches. */
export interface GrupoEscolhasProps extends React.FieldsetHTMLAttributes<HTMLFieldSetElement> {
  rotulo?: React.ReactNode;
  children?: React.ReactNode;
}
export declare function GrupoEscolhas(props: GrupoEscolhasProps): React.ReactElement;

/** Card de conteúdo em `superficie`, cantos `raio-card`. */
export interface CardProps extends React.HTMLAttributes<HTMLElement> {
  /** Rótulo pequeno em caixa-alta acima do título. */
  rotulo?: React.ReactNode;
  /** Título (estilo `interface-titulo`). */
  titulo?: React.ReactNode;
  /** Botões no pé do card. */
  acoes?: React.ReactNode;
  /** Versão sobre `fundo` com borda `linha`, para usar em cima de superfícies. */
  contorno?: boolean;
  /** Elemento raiz (padrão `article`). */
  as?: keyof JSX.IntrinsicElements;
  children?: React.ReactNode;
}
export declare function Card(props: CardProps): React.ReactElement;

/** Tag de status ou categoria, 24px de altura, em caixa-alta. */
export interface TagProps extends React.HTMLAttributes<HTMLSpanElement> {
  tom?: 'neutro' | 'destaque' | 'sucesso' | 'atencao' | 'erro';
  children?: React.ReactNode;
}
export declare function Tag(props: TagProps): React.ReactElement;

/** Aviso em faixa, dentro da página. */
export interface AvisoProps extends React.HTMLAttributes<HTMLDivElement> {
  tom?: Estado;
  titulo?: React.ReactNode;
  /** Uma ação em texto (`LinkAcao`) abaixo da mensagem. */
  acao?: React.ReactNode;
  /** Mostra o botão de fechar. */
  onFechar?: () => void;
  children?: React.ReactNode;
}
export declare function Aviso(props: AvisoProps): React.ReactElement;

/** Toast: aviso passageiro no tema oposto ao da página. Empilhe dentro de `RegiaoToasts`. */
export interface ToastProps extends React.HTMLAttributes<HTMLDivElement> {
  tom?: Estado;
  titulo?: React.ReactNode;
  acao?: React.ReactNode;
  onFechar?: () => void;
  /** Força o tema do toast; por padrão ele usa o oposto do tema em volta. */
  tema?: 'dia' | 'madrugada';
  children?: React.ReactNode;
}
export declare function Toast(props: ToastProps): React.ReactElement;

/** Pilha de toasts, fixa no canto inferior direito, com aria-live. */
export interface RegiaoToastsProps extends React.HTMLAttributes<HTMLDivElement> {
  /** `false` deixa a pilha no fluxo da página (para documentação). */
  fixa?: boolean;
  children?: React.ReactNode;
}
export declare function RegiaoToasts(props: RegiaoToastsProps): React.ReactElement;

/** Ação em texto sublinhado, para Aviso e Toast. */
export interface LinkAcaoProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {}
export declare function LinkAcao(props: LinkAcaoProps): React.ReactElement;

/** Glifos de interface, 20 × 20, traço de 2px em `currentColor`. */
export declare const Icones: Record<'check' | 'fechar' | 'seta' | 'info' | 'sucesso' | 'atencao' | 'erro', () => React.ReactElement>;

declare global {
  interface Window {
    Ortus: {
      Botao: typeof Botao; CampoTexto: typeof CampoTexto; CampoSelect: typeof CampoSelect; AreaTexto: typeof AreaTexto;
      Checkbox: typeof Checkbox; Radio: typeof Radio; Switch: typeof Switch; GrupoEscolhas: typeof GrupoEscolhas;
      Card: typeof Card; Tag: typeof Tag; Aviso: typeof Aviso; Toast: typeof Toast; RegiaoToasts: typeof RegiaoToasts;
      LinkAcao: typeof LinkAcao; Icones: typeof Icones;
    };
  }
}
