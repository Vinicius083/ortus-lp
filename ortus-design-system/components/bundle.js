/* @ds-bundle: {"format":4,"namespace":"Ortus","components":[{"name":"Botao"},{"name":"CampoTexto"},{"name":"CampoSelect"},{"name":"AreaTexto"},{"name":"Checkbox"},{"name":"Radio"},{"name":"Switch"},{"name":"Card"},{"name":"Tag"},{"name":"Aviso"},{"name":"Toast"}]} */
(function () {
  "use strict";
  var React = window.React;
  if (!React) return; /* sem React na página, os componentes não carregam; o resto da página segue */
  var h = React.createElement;

  function cx() {
    var out = [];
    for (var i = 0; i < arguments.length; i++) if (arguments[i]) out.push(arguments[i]);
    return out.join(" ");
  }
  function sem(obj, chaves) {
    var out = {};
    for (var k in obj) if (Object.prototype.hasOwnProperty.call(obj, k) && chaves.indexOf(k) < 0) out[k] = obj[k];
    return out;
  }
  function useIdOu(id) {
    var gerado = React.useId ? React.useId() : "ot-" + Math.random().toString(36).slice(2);
    return id || "ot" + gerado.replace(/:/g, "");
  }

  /* Glifos de interface: traço de 2px, pontas retas, cor do texto. */
  function svg(filhos) {
    return h("svg", { viewBox: "0 0 20 20", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "square", strokeLinejoin: "miter", "aria-hidden": true, focusable: "false" }, filhos);
  }
  var Icones = {
    check: function () { return svg(h("polyline", { points: "4.5 10.5 8.5 14.5 15.5 6" })); },
    fechar: function () { return svg(h("path", { d: "M5.5 5.5l9 9M14.5 5.5l-9 9" })); },
    seta: function () { return svg(h("polyline", { points: "5.5 8 10 12.5 14.5 8" })); },
    info: function () { return svg([h("circle", { key: "c", cx: 10, cy: 10, r: 8 }), h("path", { key: "p", d: "M10 9v5M10 6v0.01" })]); },
    sucesso: function () { return svg([h("circle", { key: "c", cx: 10, cy: 10, r: 8 }), h("polyline", { key: "p", points: "6.5 10.5 9 13 13.5 7.5" })]); },
    atencao: function () { return svg([h("path", { key: "t", d: "M10 2.5l8 14.5H2z" }), h("path", { key: "p", d: "M10 8v4M10 14.5v0.01" })]); },
    erro: function () { return svg([h("rect", { key: "r", x: 2.5, y: 2.5, width: 15, height: 15 }), h("path", { key: "p", d: "M7 7l6 6M13 7l-6 6" })]); }
  };
  var ROTULO_ESTADO = { info: "Informação", sucesso: "Sucesso", atencao: "Atenção", erro: "Erro" };

  /* ---------- Botão ---------- */
  function Botao(props) {
    var variante = props.variante || "fill";
    var tom = props.tom || "destaque";
    var tamanho = props.tamanho || "m";
    var classe = cx("ot-botao", "ot-botao--" + variante, "ot-botao--" + tom, tamanho !== "m" && "ot-botao--" + tamanho, props.larguraTotal && "ot-botao--largo", props.className);
    var resto = sem(props, ["variante", "tom", "tamanho", "iconeInicio", "iconeFim", "larguraTotal", "className", "children", "href", "type"]);
    var conteudo = [props.iconeInicio, props.children, props.iconeFim];
    if (props.href) {
      if (props.disabled) { resto["aria-disabled"] = "true"; delete resto.disabled; }
      return h.apply(null, ["a", Object.assign({ href: props.disabled ? undefined : props.href, className: classe }, resto)].concat(conteudo));
    }
    return h.apply(null, ["button", Object.assign({ type: props.type || "button", className: classe }, resto)].concat(conteudo));
  }

  /* ---------- Campos ---------- */
  function Campo(cfg) {
    var id = cfg.id;
    var idAjuda = cfg.ajuda ? id + "-ajuda" : null;
    var idErro = cfg.erro ? id + "-erro" : null;
    return {
      descritores: [idErro, idAjuda].filter(Boolean).join(" ") || undefined,
      envolver: function (controle) {
        return h("div", { className: cx("ot-campo", cfg.className) },
          cfg.rotulo ? h("label", { className: "ot-campo__rotulo", htmlFor: id }, cfg.rotulo) : null,
          h("div", { className: "ot-campo__controle" }, controle),
          cfg.erro ? h("p", { className: "ot-campo__erro", id: idErro }, Icones.erro(), cfg.erro) : null,
          cfg.ajuda ? h("p", { className: "ot-campo__ajuda", id: idAjuda }, cfg.ajuda) : null
        );
      }
    };
  }
  var CHAVES_CAMPO = ["rotulo", "ajuda", "erro", "className", "id", "opcoes", "placeholder", "linhas"];

  function CampoTexto(props) {
    var id = useIdOu(props.id);
    var c = Campo({ id: id, rotulo: props.rotulo, ajuda: props.ajuda, erro: props.erro, className: props.className });
    return c.envolver(h("input", Object.assign({
      id: id,
      type: "text",
      className: "ot-entrada",
      placeholder: props.placeholder,
      "aria-invalid": props.erro ? "true" : undefined,
      "aria-describedby": c.descritores
    }, sem(props, CHAVES_CAMPO))));
  }

  function CampoSelect(props) {
    var id = useIdOu(props.id);
    var c = Campo({ id: id, rotulo: props.rotulo, ajuda: props.ajuda, erro: props.erro, className: props.className });
    var opcoes = (props.opcoes || []).map(function (o) {
      var valor = typeof o === "string" ? o : o.valor;
      var texto = typeof o === "string" ? o : (o.rotulo || o.valor);
      return h("option", { key: valor, value: valor, disabled: o.disabled }, texto);
    });
    var resto = sem(props, CHAVES_CAMPO.concat(["children"]));
    if (props.placeholder && resto.value === undefined && resto.defaultValue === undefined) resto.defaultValue = "";
    return c.envolver([
      h.apply(null, ["select", Object.assign({
        key: "s",
        id: id,
        className: "ot-entrada ot-entrada--select",
        "aria-invalid": props.erro ? "true" : undefined,
        "aria-describedby": c.descritores
      }, resto)].concat(props.placeholder ? [h("option", { key: "_", value: "", disabled: true }, props.placeholder)] : [], opcoes, props.children ? [props.children] : [])),
      h("span", { key: "i", className: "ot-campo__seta" }, Icones.seta())
    ]);
  }

  function AreaTexto(props) {
    var id = useIdOu(props.id);
    var c = Campo({ id: id, rotulo: props.rotulo, ajuda: props.ajuda, erro: props.erro, className: props.className });
    return c.envolver(h("textarea", Object.assign({
      id: id,
      rows: props.linhas || 4,
      className: "ot-entrada ot-entrada--area",
      placeholder: props.placeholder,
      "aria-invalid": props.erro ? "true" : undefined,
      "aria-describedby": c.descritores
    }, sem(props, CHAVES_CAMPO))));
  }

  /* ---------- Seleção ---------- */
  function Escolha(tipo, classeControle, extra) {
    return function (props) {
      var id = useIdOu(props.id);
      var ref = React.useRef(null);
      React.useEffect(function () {
        if (ref.current && tipo === "checkbox") ref.current.indeterminate = !!props.indeterminado;
      }, [props.indeterminado]);
      var idAjuda = props.ajuda ? id + "-ajuda" : undefined;
      var input = h("input", Object.assign({
        ref: ref,
        id: id,
        type: tipo,
        className: classeControle,
        "aria-describedby": idAjuda
      }, extra || {}, sem(props, ["rotulo", "ajuda", "className", "id", "indeterminado", "children"])));
      var texto = props.rotulo || props.children;
      return h("label", { className: cx("ot-escolha", props.disabled && "ot-escolha--desligada", props.className), htmlFor: id },
        input,
        texto || props.ajuda ? h("span", null, texto, props.ajuda ? h("span", { className: "ot-escolha__ajuda", id: idAjuda }, props.ajuda) : null) : null
      );
    };
  }
  var Checkbox = Escolha("checkbox", "ot-caixa");
  var Radio = Escolha("radio", "ot-radio");
  var Switch = Escolha("checkbox", "ot-switch", { role: "switch" });

  function GrupoEscolhas(props) {
    return h("fieldset", Object.assign({ className: cx("ot-grupo", props.className) }, sem(props, ["rotulo", "className", "children"])),
      props.rotulo ? h("legend", { className: "ot-grupo__rotulo" }, props.rotulo) : null,
      props.children
    );
  }

  /* ---------- Card ---------- */
  function Card(props) {
    var Tag_ = props.as || "article";
    return h(Tag_, Object.assign({ className: cx("ot-card", props.contorno && "ot-card--contorno", props.className) }, sem(props, ["as", "contorno", "rotulo", "titulo", "acoes", "className", "children"])),
      props.rotulo ? h("p", { className: "ot-card__rotulo" }, props.rotulo) : null,
      props.titulo ? h("h3", { className: "ot-card__titulo" }, props.titulo) : null,
      typeof props.children === "string" ? h("p", { className: "ot-card__corpo" }, props.children) : props.children,
      props.acoes ? h("div", { className: "ot-card__acoes" }, props.acoes) : null
    );
  }

  /* ---------- Tag ---------- */
  function Tag(props) {
    return h("span", Object.assign({ className: cx("ot-tag", "ot-tag--" + (props.tom || "neutro"), props.className) }, sem(props, ["tom", "className", "children"])), props.children);
  }

  /* ---------- Aviso ---------- */
  function Aviso(props) {
    var tom = props.tom || "info";
    var urgente = tom === "erro" || tom === "atencao";
    return h("div", Object.assign({ className: cx("ot-aviso", "ot-aviso--" + tom, props.className), role: urgente ? "alert" : "status" }, sem(props, ["tom", "titulo", "acao", "onFechar", "className", "children"])),
      h("span", { className: "ot-aviso__icone" }, (Icones[tom] || Icones.info)()),
      h("div", { className: "ot-aviso__texto" },
        h("span", { className: "ot-sr" }, (ROTULO_ESTADO[tom] || "") + ": "),
        props.titulo ? h("p", { className: "ot-aviso__titulo" }, props.titulo) : null,
        props.children ? h("p", { className: "ot-aviso__corpo" }, props.children) : null,
        props.acao || null
      ),
      props.onFechar ? h("button", { type: "button", className: "ot-fechar", "aria-label": "Fechar aviso", onClick: props.onFechar }, Icones.fechar()) : h("span")
    );
  }

  /* ---------- Toast ---------- */
  function temaOposto(el) {
    var alvo = (el && el.closest && el.closest("[data-theme]")) || document.documentElement;
    return alvo.getAttribute("data-theme") === "madrugada" ? "dia" : "madrugada";
  }
  function Toast(props) {
    var tom = props.tom || "info";
    var ref = React.useRef(null);
    var estado = React.useState(function () { return temaOposto(null); });
    var inverso = estado[0], setInverso = estado[1];
    React.useLayoutEffect(function () {
      if (props.tema) return undefined;
      var atualizar = function () { setInverso(temaOposto(ref.current && ref.current.parentElement)); };
      atualizar();
      var obs = new MutationObserver(atualizar);
      obs.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
      return function () { obs.disconnect(); };
    }, [props.tema]);
    return h("div", Object.assign({
      ref: ref,
      className: cx("ot-toast", "ot-toast--" + tom, props.className),
      "data-theme": props.tema || inverso,
      role: tom === "erro" ? "alert" : "status"
    }, sem(props, ["tom", "titulo", "acao", "onFechar", "tema", "className", "children"])),
      h("span", { className: "ot-toast__icone" }, (Icones[tom] || Icones.info)()),
      h("div", { className: "ot-toast__texto" },
        h("span", { className: "ot-sr" }, (ROTULO_ESTADO[tom] || "") + ": "),
        props.titulo ? h("p", { className: "ot-toast__titulo" }, props.titulo) : null,
        props.children ? h("p", { className: "ot-toast__corpo" }, props.children) : null,
        props.acao || null
      ),
      props.onFechar ? h("button", { type: "button", className: "ot-fechar", "aria-label": "Fechar", onClick: props.onFechar }, Icones.fechar()) : h("span")
    );
  }
  function RegiaoToasts(props) {
    var fixa = props.fixa !== false;
    return h("div", Object.assign({ className: cx("ot-toasts", fixa && "ot-toasts--fixa", props.className), "aria-live": "polite" }, sem(props, ["fixa", "className", "children"])), props.children);
  }

  /* Ação em texto, para Aviso e Toast. */
  function LinkAcao(props) {
    return h("button", Object.assign({ type: "button", className: cx("ot-link-acao", props.className) }, sem(props, ["className"])));
  }

  var api = {
    Botao: Botao,
    CampoTexto: CampoTexto,
    CampoSelect: CampoSelect,
    AreaTexto: AreaTexto,
    Checkbox: Checkbox,
    Radio: Radio,
    Switch: Switch,
    GrupoEscolhas: GrupoEscolhas,
    Card: Card,
    Tag: Tag,
    Aviso: Aviso,
    Toast: Toast,
    RegiaoToasts: RegiaoToasts,
    LinkAcao: LinkAcao,
    Icones: Icones
  };
  window.Ortus = Object.assign(window.Ortus || {}, api);
})();
