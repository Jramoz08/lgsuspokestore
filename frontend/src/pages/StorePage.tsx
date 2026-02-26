import { useEffect, useMemo, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { getPokemons, getPokemonDetail } from "../api/pokemon.api";
import type { PokemonProduct } from "../api/pokemon.api";
import { addToCart } from "../api/cart.api";
import { AppNavbar } from "../components/AppNavbar";
import { getCart } from "../api/cart.api";
import { useCartStore } from "../store/cart.store";
import { useSessionStore } from "../store/session.store";
import { calcCartCount } from "../store/cart.utils";
import "../styles/store.css";

type Detail = {
  id: number;
  name: string;
  image: string;
  imageAnimated: string;
  price: number;
  category: string;
  description: string;
  types: string[];
  stats: Array<{ name: string; value: number }>;
};

export function StorePage() {
  const navigate = useNavigate();

  // listado
  const [pokemons, setPokemons] = useState<PokemonProduct[]>([]);
  const [loadingList, setLoadingList] = useState(true);
  const [listError, setListError] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const LIMIT = 150;
  const [offset, setOffset] = useState(0);
  const sliderRef = useRef<HTMLDivElement | null>(null);
  const [detailAnimKey, setDetailAnimKey] = useState(0);
  const [category, setCategory] = useState("all");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  // detalle
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [detail, setDetail] = useState<Detail | null>(null);
  const [loadingDetail, setLoadingDetail] = useState(false);
  const [detailError, setDetailError] = useState<string | null>(null);

  //navbar
  const token = useSessionStore((s) => s.token);
  const setCartCount = useCartStore((s) => s.setCartCount);

  useEffect(() => {
    async function load() {
      try {
        setListError(null);
        setLoadingList(true);
        const data = await getPokemons(LIMIT, offset);
        setPokemons(data);
      } catch (e: any) {
        setListError(e?.response?.data?.message ?? "Error cargando productos");
      } finally {
        setLoadingList(false);
      }
    }
    load();
  }, [offset]);

  useEffect(() => {
    async function loadCartCount() {
      if (!token) {
        setCartCount(0);
        return;
      }
      const items = await getCart();
      const count = items.reduce((acc, i) => acc + i.qty, 0);
      setCartCount(count);
    }
    loadCartCount();
  }, [token]);

  useEffect(() => {
    const el = sliderRef.current;
    if (!el) return;
    const detach = attachDragToScroll(el);
    return detach;
  }, []);

  useEffect(() => {
    async function syncCart() {
      if (!token) {
        setCartCount(0);
        return;
      }
      const items = await getCart();
      setCartCount(calcCartCount(items));
    }
    syncCart();
  }, [token, setCartCount]);

  useEffect(() => {
    if (!selectedId) return;

    async function loadDetail() {
      try {
        setDetailError(null);
        setLoadingDetail(true);

        setDetailAnimKey((k) => k + 1);

        const d = await getPokemonDetail(selectedId!);
        setDetail(d);
      } catch (e: any) {
        setDetailError(e?.response?.data?.message ?? "Error cargando detalle");
        setDetail(null);
      } finally {
        setLoadingDetail(false);
      }
    }

    loadDetail();
  }, [selectedId]);

  function attachDragToScroll(el: HTMLDivElement) {
    let isDown = false;
    let startX = 0;
    let scrollLeft = 0;

    const onMouseDown = (e: MouseEvent) => {
      isDown = true;
      el.classList.add("dragging");
      startX = e.pageX - el.offsetLeft;
      scrollLeft = el.scrollLeft;
    };

    const onMouseLeave = () => {
      isDown = false;
      el.classList.remove("dragging");
    };

    const onMouseUp = () => {
      isDown = false;
      el.classList.remove("dragging");
    };

    const onMouseMove = (e: MouseEvent) => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - el.offsetLeft;
      const walk = (x - startX) * 1.2;
      el.scrollLeft = scrollLeft - walk;
    };

    el.addEventListener("mousedown", onMouseDown);
    el.addEventListener("mouseleave", onMouseLeave);
    el.addEventListener("mouseup", onMouseUp);
    el.addEventListener("mousemove", onMouseMove);

    return () => {
      el.removeEventListener("mousedown", onMouseDown);
      el.removeEventListener("mouseleave", onMouseLeave);
      el.removeEventListener("mouseup", onMouseUp);
      el.removeEventListener("mousemove", onMouseMove);
    };
  }

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const min = minPrice === "" ? null : Number(minPrice);
    const max = maxPrice === "" ? null : Number(maxPrice);

    return pokemons.filter((p) => {
      const matchName = !q || p.name.toLowerCase().includes(q);
      const matchCategory = category === "all" || p.category === category;

      const matchMin = min === null || p.price >= min;
      const matchMax = max === null || p.price <= max;

      return matchName && matchCategory && matchMin && matchMax;
    });
  }, [pokemons, query, category, minPrice, maxPrice]);

  const categories = useMemo(() => {
    const set = new Set(pokemons.map((p) => p.category));
    return ["all", ...Array.from(set).sort()];
  }, [pokemons]);

  async function onAdd(pokemonId: number) {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
      return;
    }
    const items = await addToCart(pokemonId, 1);
    setCartCount(calcCartCount(items));
  }

  async function soldOut(pokemonId: number) {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
      return;
    }
    const items = await addToCart(pokemonId, 1);
    setCartCount(calcCartCount(items));
    navigate("/cart");
  }

  return (
    <div className="store_bg">
      {/* Header */}
      <>
        <AppNavbar />
        <div className="container mt-4"></div>
      </>
      <div className="content_detail mt-4 mx-5">
        {/* Detalle arriba */}
        <div className="">
          {!selectedId && (
            <div className=" detail-animate">
              <div>
                <h2 className="text-white bg-black px-2 py-1 text-1 text-center rounded bg-opacity-50">
                  Select a Pokemon
                </h2>
              </div>
              <div>
                <img
                  src="https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/029b8bd9-cb5a-41e4-9c7e-ee516face9bb/dayo3ow-7ac86c31-8b2b-4810-89f2-e6134caf1f2d.gif?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7InBhdGgiOiIvZi8wMjliOGJkOS1jYjVhLTQxZTQtOWM3ZS1lZTUxNmZhY2U5YmIvZGF5bzNvdy03YWM4NmMzMS04YjJiLTQ4MTAtODlmMi1lNjEzNGNhZjFmMmQuZ2lmIn1dXSwiYXVkIjpbInVybjpzZXJ2aWNlOmZpbGUuZG93bmxvYWQiXX0.J4NeRgsK5XsiaDcl3AlvJIM-BM6_EvsFTzztFmBRVkk"
                  alt="aleatorio"
                  style={{
                    width: "100%",
                    maxHeight: 190,
                    objectFit: "contain",
                    marginTop: "3.5rem",
                  }}
                />
              </div>
            </div>
          )}

          {loadingDetail && (
            <div className="d-flex justify-content-center">
              <img
                src="https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/029b8bd9-cb5a-41e4-9c7e-ee516face9bb/dayo3ow-7ac86c31-8b2b-4810-89f2-e6134caf1f2d.gif?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7InBhdGgiOiIvZi8wMjliOGJkOS1jYjVhLTQxZTQtOWM3ZS1lZTUxNmZhY2U5YmIvZGF5bzNvdy03YWM4NmMzMS04YjJiLTQ4MTAtODlmMi1lNjEzNGNhZjFmMmQuZ2lmIn1dXSwiYXVkIjpbInVybjpzZXJ2aWNlOmZpbGUuZG93bmxvYWQiXX0.J4NeRgsK5XsiaDcl3AlvJIM-BM6_EvsFTzztFmBRVkk"
                alt=""
                style={{
                  width: "100%",
                  maxHeight: 190,
                  objectFit: "contain",
                  marginTop: "3.5rem",
                }}
              />
            </div>
          )}

          {detailError && (
            <div className="alert alert-danger mb-0">{detailError}</div>
          )}

          {!loadingDetail && !detailError && detail && (
            <div key={detailAnimKey} className="detail-animate text-white">
              <div className="row g-0 p-3 d-flex justify-content-between min-vh-80">
                <div className="col-md-3 rounded bg-opacity-50 bg-black px-3 py-2 h-75">
                  <h3 className="text-capitalize mb-0">{detail.name}</h3>
                  <div className="text-white">{detail.category}</div>

                  <p className="mt-3 mb-2 me-2">{detail.description}</p>

                  <div className="mb-2 types_pokemon">
                    {detail.types.map((t) => (
                      <span
                        key={t}
                        className={`badge  me-2 text-capitalize ${t}`}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="col-md-6 d-flex flex-column-reverse">
                  <div className="col-md-12 text-center m-3 m-sm-0">
                    <img
                      src={detail.imageAnimated || detail.image}
                      alt={detail.name}
                      style={{
                        width: "100%",
                        maxHeight: 180,
                        objectFit: "contain",
                        imageRendering: "pixelated",
                        marginBottom: "0rem",
                      }}
                    />
                  </div>
                </div>
                <div className="col-md-3 rounded bg-opacity-50 bg-black px-3 py-2 h-75">
                  <div className="mb-3">
                    <strong>Statistics:</strong>
                    <div className="small text-white d-flex flex-column">
                      {detail.stats.slice(0, 3).map((s) => (
                        <span key={s.name} className="me-3">
                          <span className="text-white">{s.name}</span>:{" "}
                          {s.value}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="h5 mt-2">Price: ${detail.price}</div>
                  <div className="d-flex flex-column gap-2 ">
                    <button
                      className="btn btn-success me-2"
                      onClick={() => onAdd(detail.id)}
                    >
                      Add to cart
                    </button>
                    <button
                      className="btn btn-danger"
                      onClick={() => soldOut(detail.id)}
                    >
                      Buy now
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Barra superior: Search + botón Filtrar */}
        <div className="d-flex gap-2 align-items-center px-3 mb-3">
          <input
            className="form-control"
            placeholder="Search your Pokémon..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            style={{ maxWidth: 320 }}
          />

          <button
            className="btn btn-outline-dark bg-black text-white bg-opacity-75"
            type="button"
            data-bs-toggle="offcanvas"
            data-bs-target="#filtersOffcanvas"
            aria-controls="filtersOffcanvas"
          >
            Filters
          </button>

          <button
            className="btn btn-outline-dark bg-black text-white bg-opacity-75"
            onClick={() => {
              setCategory("all");
              setMinPrice("");
              setMaxPrice("");
            }}
          >
            Reset
          </button>
        </div>

        {/* Offcanvas filtros */}
        <div
          className="offcanvas offcanvas-end"
          tabIndex={-1}
          id="filtersOffcanvas"
          aria-labelledby="filtersOffcanvasLabel"
        >
          <div className="offcanvas-header">
            <h5 className="offcanvas-title" id="filtersOffcanvasLabel">
              Filters
            </h5>
            <button
              type="button"
              className="btn-close"
              data-bs-dismiss="offcanvas"
              aria-label="Close"
            />
          </div>

          <div className="offcanvas-body">
            <div className="mb-3">
              <label className="form-label">Category</label>
              <select
                className="form-select"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                {categories.map((c) => (
                  <option key={c} value={c}>
                    {c === "all" ? "All" : c}
                  </option>
                ))}
              </select>
            </div>

            <div className="row g-2">
              <div className="col-6">
                <label className="form-label">Min Price</label>
                <input
                  type="number"
                  className="form-control"
                  value={minPrice}
                  onChange={(e) => setMinPrice(e.target.value)}
                  min={0}
                />
              </div>

              <div className="col-6">
                <label className="form-label">Max Price</label>
                <input
                  type="number"
                  className="form-control"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                  min={0}
                />
              </div>
            </div>

            <hr />

            <div className="d-grid gap-2">
              <button
                className="btn btn-outline-secondary"
                onClick={() => {
                  setCategory("all");
                  setMinPrice("");
                  setMaxPrice("");
                }}
              >
                Clear filters
              </button>
            </div>
          </div>
        </div>

        {/* Listado abajo */}

        {/* Slider horizontal */}
        <div ref={sliderRef} className="poke-slider">
          {filtered.map((p) => {
            const active = p.id === selectedId;

            return (
              <div className="poke-slide" key={p.id}>
                <div
                  className={`card h-100 shadow-sm ${active ? "border-primary" : ""}`}
                  role="button"
                  onClick={() => setSelectedId(p.id)}
                >
                  <div className="card-body d-flex flex-column justify-content-center align-items-center text-center">
                    <h5 className="text-capitalize mb-1">{p.name}</h5>
                    <p className={` ${p.category}`}>{p.category}</p>
                    <img
                      src={p.image}
                      className="card-img-top p-1"
                      alt={p.name}
                      style={{
                        height: 155,
                        objectFit: "contain",
                        pointerEvents: "none",
                        imageRendering: "pixelated",
                      }}
                    />
                    <div className="fw-bold bg-white px-4 py-1 rounded border border-secondary">
                      Price:<br></br> ${p.price}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
