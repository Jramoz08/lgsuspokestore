import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { clearCart, getCart, removeFromCart } from "../api/cart.api";
import type { CartItem } from "../api/cart.api";
import { getPokemonDetail } from "../api/pokemon.api";
import { useCartStore } from "../store/cart.store";
import { AppNavbar } from "../components/AppNavbar";

type CartRow = {
  pokemonId: number;
  qty: number;
  name: string;
  price: number;
  image: string;
};

export function CartPage() {
  const navigate = useNavigate();
  const [rows, setRows] = useState<CartRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const setCartCount = useCartStore((s) => s.setCartCount);

  function ensureAuth() {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
      return false;
    }
    return true;
  }

  async function loadCart() {
    if (!ensureAuth()) return;

    try {
      setError(null);
      setLoading(true);

      const items: CartItem[] = await getCart();

      const details = await Promise.all(
        items.map(async (i) => {
          const d = await getPokemonDetail(i.pokemonId);
          return {
            pokemonId: i.pokemonId,
            qty: i.qty,
            name: d.name,
            price: d.price,
            image: d.image,
          } as CartRow;
        }),
      );

      setRows(details);
    } catch (e: any) {
      setError(e?.response?.data?.message ?? "Error cargando carrito");
    } finally {
      setLoading(false);
    }
  }

  async function onRemove(pokemonId: number) {
    try {
      await removeFromCart(pokemonId);
      await loadCart();
    } catch (e: any) {
      setError(e?.response?.data?.message ?? "No se pudo eliminar");
    }
  }

  async function onClear() {
    try {
      await clearCart();
      await loadCart();
    } catch (e: any) {
      setError(e?.response?.data?.message ?? "No se pudo limpiar carrito");
    }
  }

  useEffect(() => {
    loadCart();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const total = rows.reduce((acc, r) => acc + r.price * r.qty, 0);

  if (loading) return <div className="container mt-4">loading cart...</div>;

  return (
    <div>
      <AppNavbar />
      <div className="container mt-4">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <Link to="/" className="btn btn-outline-secondary">
            ← Continue shopping
          </Link>
          <button
            className="btn btn-outline-danger"
            onClick={onClear}
            disabled={!rows.length}
          >
            Clear cart
          </button>
        </div>

        <h1 className="mb-3">Cart</h1>
        <h2 className="mb-3">Summary</h2>

        {error && <div className="alert alert-danger">{error}</div>}

        {!rows.length ? (
          <div className="alert alert-info">Your cart is empty.</div>
        ) : (
          <>
            <div className="list-group mb-3">
              {rows.map((r) => (
                <div key={r.pokemonId} className="list-group-item">
                  <div className="d-flex align-items-center gap-3">
                    <img
                      src={r.image}
                      alt={r.name}
                      style={{ width: 60, height: 60, objectFit: "contain" }}
                    />
                    <div className="flex-grow-1">
                      <div className="fw-bold text-capitalize">{r.name}</div>
                      <div className="text-muted">
                        ${r.price} x {r.qty}
                      </div>
                    </div>
                    <button
                      className="btn btn-sm btn-outline-danger"
                      onClick={() => onRemove(r.pokemonId)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="d-flex justify-content-between align-items-center">
              <h4>Total: ${total}</h4>
              <button className="btn btn-success" disabled>
                Payment methods
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
