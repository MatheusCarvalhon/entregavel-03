import { useEffect, useRef, useState } from 'react';
import {
  ArrowDownRight, ArrowRight, Check, CircleCheck, Leaf, Minus, Plus,
  RotateCcw, ShoppingBag, Trash2,
} from 'lucide-react';

const products = [
  { id: 'garrafa', name: 'Garrafa Térmica', detail: 'Aço inox · 500 ml', price: 8900 },
  { id: 'caderno', name: 'Caderno de Linho', detail: 'Capa dura · A5', price: 4600 },
  { id: 'organizador', name: 'Organizador Arco', detail: 'Resina fosca · Oliva', price: 6400 },
];

const real = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
const money = (cents) => real.format(cents / 100);
const iconButton = 'inline-grid size-8 place-items-center rounded-full border border-line bg-white transition hover:bg-leaf';

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <section id="contador" aria-labelledby="contador-titulo" className="scroll-mt-5 rounded-2xl border border-line bg-[#efefe7] px-6 py-6 sm:flex sm:items-center sm:justify-between sm:gap-5 sm:px-8">
      <div>
        <h2 id="contador-titulo" className="font-display text-[2rem] leading-none">Exercício de contador</h2>
        <p className="mt-2 text-sm text-muted">Altere o valor para observar a atualização com <code className="font-semibold text-pine">useState</code>.</p>
      </div>
      <div className="mt-5 flex items-center gap-2 sm:mt-0">
        <button type="button" className={iconButton} onClick={() => setCount((current) => current - 1)} aria-label="Diminuir contador"><Minus size={15} /></button>
        <output aria-label="Valor do contador" className="min-w-12 text-center text-lg font-semibold tabular-nums">{count}</output>
        <button type="button" className={iconButton} onClick={() => setCount((current) => current + 1)} aria-label="Aumentar contador"><Plus size={15} /></button>
        <button type="button" className={iconButton} onClick={() => setCount(0)} aria-label="Zerar contador"><RotateCcw size={14} /></button>
      </div>
    </section>
  );
}

function ProductCard({ product, onAdd }) {
  const [added, setAdded] = useState(false);
  const feedbackTimer = useRef();

  useEffect(() => () => clearTimeout(feedbackTimer.current), []);

  function handleAdd() {
    onAdd(product);
    setAdded(true);
    clearTimeout(feedbackTimer.current);
    feedbackTimer.current = setTimeout(() => setAdded(false), 1100);
  }

  return (
    <article className="overflow-hidden rounded-2xl border border-line bg-white">
      <img src={`${import.meta.env.BASE_URL}produtos/${product.id}.webp`} alt="" width="600" height="480" className="aspect-[5/4] h-auto w-full bg-[#e7e6dc] object-cover" />
      <div className="p-4">
        <h3 className="text-[1.03rem] font-bold leading-tight">{product.name}</h3>
        <p className="mt-1 text-xs text-muted">{product.detail}</p>
        <p className="mt-4 text-[1.03rem] font-bold tabular-nums">{money(product.price)}</p>
        <button
          type="button"
          onClick={handleAdd}
          aria-label={`Adicionar ${product.name}`}
          className={`mt-3 flex min-h-10 w-full items-center justify-center gap-1.5 rounded-lg border px-2 text-xs font-bold transition-colors ${added ? 'border-pine bg-pine text-white' : 'border-line bg-paper text-pine hover:border-pine hover:bg-leaf'}`}
        >
          {added ? <><Check size={15} /> Adicionado</> : <><Plus size={15} /> Adicionar</>}
        </button>
        <span role="status" className="sr-only">{added && `${product.name} foi adicionado ao carrinho.`}</span>
      </div>
    </article>
  );
}

function CartLine({ item, onAdd, onRemove }) {
  return (
    <li className="border-b border-line py-3.5">
      <div className="flex items-baseline justify-between gap-3 text-sm font-bold">
        <span>{item.name}</span>
        <span className="shrink-0 tabular-nums">{money(item.price * item.quantity)}</span>
      </div>
      <div className="mt-2 flex items-center gap-2">
        <button type="button" className={iconButton} onClick={() => onRemove(item.id)} aria-label={`Diminuir quantidade de ${item.name}`}><Minus size={14} /></button>
        <span className="min-w-5 text-center text-sm tabular-nums">{item.quantity}</span>
        <button type="button" className={iconButton} onClick={() => onAdd(item)} aria-label={`Aumentar quantidade de ${item.name}`}><Plus size={14} /></button>
        <button type="button" className="ml-auto grid size-8 place-items-center rounded-full text-muted transition hover:bg-red-50 hover:text-red-700" onClick={() => onRemove(item.id, true)} aria-label={`Remover ${item.name} do carrinho`}><Trash2 size={15} /></button>
      </div>
    </li>
  );
}

function App() {
  const [cart, setCart] = useState([]);
  const [name, setName] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [receipt, setReceipt] = useState(null);
  const nameInput = useRef(null);

  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  const total = cart.reduce((sum, item) => sum + item.quantity * item.price, 0);
  const nameError = submitted && !name.trim();

  function addItem(product) {
    setCart((current) => {
      const existing = current.find((item) => item.id === product.id);
      if (existing) {
        return current.map((item) => item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item);
      }
      return [...current, { ...product, quantity: 1 }];
    });
    setReceipt(null);
  }

  function removeItem(productId, removeAll = false) {
    setCart((current) => {
      const index = current.findIndex((item) => item.id === productId);
      if (index < 0) return current;

      const item = current[index];
      if (removeAll || item.quantity === 1) {
        return [...current.slice(0, index), ...current.slice(index + 1)];
      }
      return current.map((entry) => entry.id === productId
        ? { ...entry, quantity: entry.quantity - 1 }
        : entry);
    });
  }

  function handleCheckout(event) {
    event.preventDefault();
    setSubmitted(true);
    setReceipt(null);

    if (!name.trim()) {
      nameInput.current?.focus();
      return;
    }
    if (cart.length === 0) return;

    setReceipt({ name: name.trim(), total });
    setCart([]);
    setName('');
    setSubmitted(false);
  }

  return (
    <>
      <header className="border-b border-line bg-paper">
        <div className="mx-auto flex min-h-[4.45rem] max-w-7xl items-center justify-between gap-3 px-5 sm:px-8 lg:px-12">
          <a href="#inicio" className="flex items-center gap-2.5 rounded text-pine" aria-label="Prumo, início">
            <span className="grid size-8 place-items-center rounded-lg bg-pine text-paper"><Leaf size={18} strokeWidth={1.6} aria-hidden="true" /></span>
            <span className="font-display text-3xl leading-none">Prumo<span aria-hidden="true">.</span></span>
          </a>
          <nav aria-label="Navegação principal" className="hidden items-center gap-7 text-sm font-semibold text-muted sm:flex">
            <a href="#catalogo" className="hover:text-pine">Catálogo</a>
            <a href="#contador" className="hover:text-pine">Contador</a>
          </nav>
          <a href="#carrinho" className="flex items-center gap-2 rounded-full border border-line bg-white py-1.5 pr-1.5 pl-3 text-sm font-bold text-pine">
            <ShoppingBag size={15} aria-hidden="true" /> Carrinho
            <span className="grid min-w-6 place-items-center rounded-full bg-leaf px-1.5 text-xs leading-6 tabular-nums" aria-label={`${count} unidades`}>{count}</span>
          </a>
        </div>
      </header>

      <main id="inicio" className="mx-auto max-w-7xl px-5 pb-12 sm:px-8 lg:px-12">
        <section aria-labelledby="titulo" className="relative mt-5 overflow-hidden rounded-3xl bg-pine px-6 py-9 text-paper sm:mt-7 sm:px-10 sm:py-11 lg:px-12">
          <div aria-hidden="true" className="pointer-events-none absolute -top-32 -right-36 size-[29rem] rounded-full border border-white/15 sm:-right-20 before:absolute before:inset-12 before:rounded-full before:border before:border-white/15 after:absolute after:inset-24 after:rounded-full after:border after:border-white/15" />
          <div className="relative max-w-2xl">
            <h1 id="titulo" className="font-display text-[clamp(3rem,7vw,5.25rem)] leading-[0.9] tracking-tight">Essenciais para<br /><em className="text-[#d5e4cc]">a sua mesa.</em></h1>
            <p className="mt-5 max-w-96 text-sm leading-relaxed text-[#e1e9db] sm:text-base">Acessórios para organizar, escrever e trabalhar no seu ritmo.</p>
            <a href="#catalogo" className="mt-6 inline-flex min-h-10 items-center gap-2 rounded-full bg-leaf px-4 text-sm font-bold text-pine transition hover:bg-white">Ver produtos <ArrowDownRight size={15} aria-hidden="true" /></a>
          </div>
        </section>

        <div className="mt-8 grid items-start gap-7 lg:grid-cols-[minmax(0,1fr)_21rem] lg:gap-8 xl:grid-cols-[minmax(0,1fr)_22rem]">
          <section id="catalogo" aria-labelledby="catalogo-titulo" className="min-w-0 scroll-mt-5">
            <div className="mb-4 flex items-end justify-between gap-4">
              <h2 id="catalogo-titulo" className="font-display text-[2.7rem] leading-none">Catálogo</h2>
              <span className="pb-0.5 text-xs font-semibold text-muted">{products.length} produtos</span>
            </div>
            <div className="grid gap-3 sm:grid-cols-3 xl:gap-4">
              {products.map((product) => <ProductCard key={product.id} product={product} onAdd={addItem} />)}
            </div>
          </section>

          <section id="carrinho" aria-labelledby="carrinho-titulo" className="scroll-mt-5 rounded-2xl border border-line bg-white p-5 sm:p-6">
            <div className="flex items-center gap-2.5">
              <ShoppingBag size={19} className="text-pine" aria-hidden="true" />
              <h2 id="carrinho-titulo" className="font-display text-[2rem] leading-none">Seu carrinho</h2>
            </div>

            {cart.length === 0 ? (
              <p className="my-4 rounded-lg border border-dashed border-line bg-paper px-3 py-4 text-center text-sm text-muted">Seu carrinho está vazio.</p>
            ) : (
              <ul className="mt-2 mb-4">
                {cart.map((item) => <CartLine key={item.id} item={item} onAdd={addItem} onRemove={removeItem} />)}
              </ul>
            )}

            <div className="flex items-center justify-between gap-2 border-b border-line pb-4 font-bold">
              <span className="text-sm">Total</span>
              <output aria-label="Total do carrinho" className="text-xl tabular-nums">{money(total)}</output>
            </div>

            <form onSubmit={handleCheckout} noValidate aria-labelledby="checkout-titulo" className="mt-4">
              <h3 id="checkout-titulo" className="mb-3 font-display text-[1.65rem] leading-none">Checkout</h3>
              <label htmlFor="name" className="mb-1.5 block text-xs font-bold">Nome completo</label>
              <input
                id="name" name="name" autoComplete="name" placeholder="Digite seu nome" required
                ref={nameInput} value={name} onChange={(event) => setName(event.target.value)}
                aria-invalid={nameError} aria-describedby={nameError ? 'name-error' : undefined}
                className={`w-full rounded-lg border bg-white px-3 py-2.5 text-sm placeholder:text-muted ${nameError ? 'border-red-600 bg-red-50' : 'border-line'}`}
              />
              {nameError && <p id="name-error" role="alert" className="mt-1.5 text-xs font-semibold text-red-700">Informe seu nome para finalizar o pedido.</p>}
              {submitted && !nameError && cart.length === 0 && <p role="alert" className="mt-2 text-xs font-semibold text-red-700">Adicione pelo menos um produto ao carrinho.</p>}
              <button type="submit" className="mt-3 flex min-h-10 w-full items-center justify-center gap-2 rounded-lg bg-pine px-3 py-2 text-sm font-bold text-white transition hover:bg-[#375744]">Finalizar pedido <ArrowRight size={16} aria-hidden="true" /></button>
            </form>

            {receipt && <p role="status" className="mt-3 flex items-start gap-2 rounded-lg bg-leaf p-3 text-sm font-semibold text-pine"><CircleCheck size={17} className="mt-0.5 shrink-0" /> Obrigado, {receipt.name}! Pedido simulado de {money(receipt.total)} confirmado.</p>}
          </section>
        </div>

        <div className="mt-7"><Counter /></div>
      </main>
    </>
  );
}

export default App;
