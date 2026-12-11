const produtos = [
  {id:1,nome:"Camiseta básica",categoria:"Camisetas",preco:39.90,emoji:"👕"},
  {id:2,nome:"Camiseta estampada",categoria:"Camisetas",preco:49.90,emoji:"👚"},
  {id:3,nome:"Calça jeans",categoria:"Calças",preco:99.90,emoji:"👖"},
  {id:4,nome:"Calça jogger",categoria:"Calças",preco:79.90,emoji:"🩳"},
  {id:5,nome:"Vestido casual",categoria:"Vestidos",preco:89.90,emoji:"👗"},
  {id:6,nome:"Vestido elegante",categoria:"Vestidos",preco:129.90,emoji:"💃"},
  {id:7,nome:"Tênis casual",categoria:"Calçados",preco:149.90,emoji:"👟"},
  {id:8,nome:"Sandália",categoria:"Calçados",preco:69.90,emoji:"🩴"}
];

let carrinho = JSON.parse(localStorage.getItem("carrinhoVitrine")) || [];
let categoriaAtual = "Todos";

const dinheiro = valor => valor.toLocaleString("pt-BR",{style:"currency",currency:"BRL"});

function mostrarProdutos(){
  const busca = document.getElementById("busca").value.toLowerCase();
  const filtrados = produtos.filter(p =>
    (categoriaAtual==="Todos" || p.categoria===categoriaAtual) &&
    p.nome.toLowerCase().includes(busca)
  );
  const area = document.getElementById("lista-produtos");
  area.innerHTML = filtrados.length ? filtrados.map(p=>`
    <article class="produto">
      <div class="produto-img" aria-hidden="true">${p.emoji}</div>
      <div class="produto-info">
        <small>${p.categoria}</small><h3>${p.nome}</h3>
        <p class="preco">${dinheiro(p.preco)}</p>
        <button class="adicionar" onclick="adicionarCarrinho(${p.id})">Adicionar ao carrinho</button>
      </div>
    </article>`).join("") : "<p>Nenhum produto encontrado.</p>";
}

function salvar(){localStorage.setItem("carrinhoVitrine",JSON.stringify(carrinho));}
function adicionarCarrinho(id){
  const item=carrinho.find(p=>p.id===id);
  if(item)item.qtd++; else carrinho.push({...produtos.find(p=>p.id===id),qtd:1});
  atualizarCarrinho();
}
function alterarQuantidade(id,delta){
  const item=carrinho.find(p=>p.id===id);
  if(!item)return;
  item.qtd+=delta;
  if(item.qtd<=0)carrinho=carrinho.filter(p=>p.id!==id);
  atualizarCarrinho();
}
function removerItem(id){carrinho=carrinho.filter(p=>p.id!==id);atualizarCarrinho();}

function atualizarCarrinho(){
  salvar();
  const area=document.getElementById("itens-carrinho");
  const quantidade=carrinho.reduce((s,p)=>s+p.qtd,0);
  const subtotal=carrinho.reduce((s,p)=>s+p.preco*p.qtd,0);
  document.getElementById("contador").textContent=quantidade;
  document.getElementById("subtotal").textContent=dinheiro(subtotal);
  document.getElementById("total").textContent=dinheiro(subtotal);
  area.innerHTML=carrinho.length ? carrinho.map(p=>`
    <div class="item-carrinho">
      <div class="item-emoji">${p.emoji}</div>
      <div class="item-detalhe"><h4>${p.nome}</h4><small>${dinheiro(p.preco)} cada</small></div>
      <div class="quantidade">
        <button aria-label="Diminuir quantidade" onclick="alterarQuantidade(${p.id},-1)">−</button>
        <strong>${p.qtd}</strong>
        <button aria-label="Aumentar quantidade" onclick="alterarQuantidade(${p.id},1)">+</button>
      </div>
      <strong>${dinheiro(p.preco*p.qtd)}</strong>
      <button class="remover" onclick="removerItem(${p.id})">Remover</button>
    </div>`).join("") : '<p class="vazio">Seu carrinho está vazio.</p>';
}

document.getElementById("busca").addEventListener("input",mostrarProdutos);
document.getElementById("filtros").addEventListener("click",e=>{
  const botao=e.target.closest("button[data-categoria]");
  if(!botao)return;
  categoriaAtual=botao.dataset.categoria;
  document.querySelectorAll(".filtro").forEach(b=>b.classList.toggle("ativo",b===botao));
  mostrarProdutos();
});
document.getElementById("finalizar").addEventListener("click",()=>{
  if(!carrinho.length){alert("Adicione pelo menos um produto ao carrinho.");return;}
  const total=carrinho.reduce((s,p)=>s+p.preco*p.qtd,0);
  alert(`Pedido demonstrativo realizado!\\nTotal: ${dinheiro(total)}\\n\\nEsta versão não processa pagamentos reais.`);
  carrinho=[];atualizarCarrinho();
});

mostrarProdutos();
atualizarCarrinho();
