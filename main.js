(function () {
  "use strict";

  // Elementos
  const campoSenha = document.getElementById("campo-senha");
  const tamanhoTexto = document.getElementById("tamanho-texto");
  const btnInc = document.getElementById("btn-inc");
  const btnDec = document.getElementById("btn-dec");
  const btnGerar = document.getElementById("btn-gerar");
  const btnCopiar = document.getElementById("btn-copiar");

  const chkMaius = document.getElementById("chk-maius");
  const chkMinus = document.getElementById("chk-minus");
  const chkNum = document.getElementById("chk-num");
  const chkSimb = document.getElementById("chk-simb");
  const chkEspeciais = document.getElementById("chk-especiais");
  const chkSemAmbiguos = document.getElementById("chk-sem-ambiguos");

  const forcaBar = document.getElementById("forca-bar");
  const entropiaTexto = document.getElementById("entropia-texto");

  // Caracteres
  const LETRAS_MAIUSCULAS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const LETRAS_MINUSCULAS = "abcdefghijklmnopqrstuvwxyz";
  const NUMEROS = "0123456789";
  const SIMBOLOS = "!@#$%*?&+-=";
  const CARACTERES_ESPECIAIS = "()[]{}<>;:,._~|/";
  const AMBIGUOS = "0OIl1|";

  let tamanhoSenha = 12;
  let senhaAtual = "";

  const FRASES_NEYMAR = [
    "🐐 Essa senha é muito louca, estilo Ney!",
    "⚽ Olha a senha do craque!",
    "🇧🇷 Senha nível seleção brasileira!",
    "🔥 A senha ficou diferente, muito louco!",
    "💫 Essa é a senha do Menino Ney!",
    "🏆 Com essa senha você é campeão!",
    "🎯 Na veia! Senha perfeita!",
    "✨ Tá maluco, essa senha é muito doida!"
  ];

  function atualizarTamanhoDisplay() {
    tamanhoTexto.textContent = tamanhoSenha;
  }

  function removerAmbiguos(conjunto) {
    return conjunto
      .split("")
      .filter(char => !AMBIGUOS.includes(char))
      .join("");
  }

  function pegarCaractereAleatorio(conjunto) {
    return conjunto[Math.floor(Math.random() * conjunto.length)];
  }

  function embaralharString(str) {
    const arr = str.split("");

    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }

    return arr.join("");
  }

  function gerarSenha() {
    let conjuntos = [];

    if (chkMaius.checked) {
      let c = LETRAS_MAIUSCULAS;
      if (chkSemAmbiguos.checked) c = removerAmbiguos(c);
      conjuntos.push(c);
    }

    if (chkMinus.checked) {
      let c = LETRAS_MINUSCULAS;
      if (chkSemAmbiguos.checked) c = removerAmbiguos(c);
      conjuntos.push(c);
    }

    if (chkNum.checked) {
      let c = NUMEROS;
      if (chkSemAmbiguos.checked) c = removerAmbiguos(c);
      conjuntos.push(c);
    }

    if (chkSimb.checked) {
      let c = SIMBOLOS;
      if (chkSemAmbiguos.checked) c = removerAmbiguos(c);
      conjuntos.push(c);
    }

    if (chkEspeciais.checked) {
      let c = CARACTERES_ESPECIAIS;
      if (chkSemAmbiguos.checked) c = removerAmbiguos(c);
      conjuntos.push(c);
    }

    if (conjuntos.length === 0) {
      chkMaius.checked = true;
      conjuntos.push(LETRAS_MAIUSCULAS);
    }

    let alfabeto = [...new Set(conjuntos.join(""))].join("");

    let senha = "";

    // garante um de cada conjunto
    conjuntos.forEach(conjunto => {
      senha += pegarCaractereAleatorio(conjunto);
    });

    while (senha.length < tamanhoSenha) {
      senha += pegarCaractereAleatorio(alfabeto);
    }

    senha = embaralharString(senha).substring(0, tamanhoSenha);

    senhaAtual = senha;
    campoSenha.value = senha;

    atualizarForca(alfabeto.length);
    mostrarFraseNeymar();
  }

  function atualizarForca(tamanhoAlfabeto) {
    const entropia = tamanhoSenha * Math.log2(tamanhoAlfabeto);

    let largura;

    if (entropia > 57) {
      largura = 100;
      forcaBar.style.background = "#3bdd9b";
    } else if (entropia > 35) {
      largura = 60;
      forcaBar.style.background = "#f5c518";
    } else {
      largura = 30;
      forcaBar.style.background = "#ff5e7a";
    }

    forcaBar.style.width = largura + "%";

    if (entropia < 35) {
      entropiaTexto.textContent =
        "⏱️ Essa senha é fraquinha, tipo chute de gol!";
    } else if (entropia < 57) {
      entropiaTexto.textContent =
        "⚽ Boa senha! Mas ainda dá para melhorar.";
    } else {
      entropiaTexto.textContent =
        "🐐 Senha muito forte! Nível Menino Ney.";
    }
  }

  function mostrarFraseNeymar() {
    const fraseElement = document.querySelector(".neymar-frase p");

    if (!fraseElement) return;

    fraseElement.textContent =
      FRASES_NEYMAR[Math.floor(Math.random() * FRASES_NEYMAR.length)];
  }

  // Eventos

  btnGerar.addEventListener("click", gerarSenha);

  btnInc.addEventListener("click", () => {
    if (tamanhoSenha < 50) {
      tamanhoSenha++;
      atualizarTamanhoDisplay();
      gerarSenha();
    }
  });

  btnDec.addEventListener("click", () => {
    if (tamanhoSenha > 6) {
      tamanhoSenha--;
      atualizarTamanhoDisplay();
      gerarSenha();
    }
  });

  btnCopiar.addEventListener("click", async () => {
    if (!senhaAtual) return;

    try {
      await navigator.clipboard.writeText(senhaAtual);

      const textoOriginal = btnCopiar.innerHTML;

      btnCopiar.innerHTML = "✅ Copiado!";

      setTimeout(() => {
        btnCopiar.innerHTML = textoOriginal;
      }, 2000);
    } catch (erro) {
      console.error(erro);
    }
  });

  document.querySelectorAll(".checkbox").forEach(cb => {
    cb.addEventListener("change", gerarSenha);
  });

  document.querySelectorAll(".tamanho-dica-item").forEach(item => {
    item.style.cursor = "pointer";

    item.addEventListener("click", () => {
      tamanhoSenha = Number(item.dataset.tamanho);
      atualizarTamanhoDisplay();
      gerarSenha();
    });
  });

  // Inicialização
  atualizarTamanhoDisplay();
  gerarSenha();

})();