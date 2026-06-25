import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";
import PostCard from "../components/PostCard";
import Avatar from "../components/Avatar";

export function ExplorePage() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const handleDelete = (id) => setPosts(prev => prev.filter(p => p._id !== id));

  useEffect(() => {
    api.get("/posts/explore").then(r => setPosts(r.data)).finally(() => setLoading(false));
  }, []);

  if (loading) return <div style={{ textAlign: "center", padding: "4rem", color: "#555" }}>Se încarcă...</div>;

  return (
    <div>
      <div style={{ padding: "16px 16px 8px", fontWeight: 700, fontSize: 18 }}>Explorează</div>
      {posts.map(p => <PostCard key={p._id} post={p} onDelete={handleDelete} />)}
    </div>
  );
}

const ROLE_COLORS = { Civil: "#888", Politie: "#4a90e2", Mecanic: "#f5a623", Pompier: "#e74c3c", Medic: "#2ecc71", Admin: "#e91e8c" };

export function MembersPage() {
  const [users, setUsers] = useState([]);
  const [myUser, setMyUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    Promise.all([api.get("/users"), api.get("/auth/me")])
      .then(([u, me]) => { setUsers(u.data); setMyUser(me.data); })
      .finally(() => setLoading(false));
  }, []);

  const handleFollow = async (targetId) => {
    try {
      const res = await api.put(`/users/${targetId}/follow`);
      setMyUser(prev => ({
        ...prev,
        following: res.data.following
          ? [...(prev.following || []), targetId]
          : (prev.following || []).filter(id => id !== targetId)
      }));
    } catch {}
  };

  if (loading) return <div style={{ textAlign: "center", padding: "4rem", color: "#555" }}>Se încarcă...</div>;

  return (
    <div style={{ padding: "16px" }}>
      <div style={{ fontWeight: 700, fontSize: 18, marginBottom: 16 }}>Membri ({users.length})</div>
      {users.map(u => {
        const isMe = u._id === myUser?._id;
        const isFollowing = myUser?.following?.includes(u._id);
        return (
          <div key={u._id} style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 0", borderBottom: "1px solid #1f1f1f" }}>
            <div onClick={() => navigate(`/profile/${u._id}`)} style={{ cursor: "pointer" }}><Avatar user={u} size={46} /></div>
            <div style={{ flex: 1, cursor: "pointer" }} onClick={() => navigate(`/profile/${u._id}`)}>
              <div style={{ fontWeight: 700, fontSize: 14 }}>{u.username}</div>
              <div style={{ fontSize: 12, color: "#666" }}>{u.bio?.slice(0, 45)}</div>
              <span style={{ fontSize: 10, color: ROLE_COLORS[u.role] || "#888", background: "#111", padding: "2px 8px", borderRadius: 20, border: `1px solid ${ROLE_COLORS[u.role] || "#333"}`, marginTop: 4, display: "inline-block" }}>{u.role}</span>
            </div>
            <div style={{ fontSize: 12, color: "#555", textAlign: "center", marginRight: 8 }}>
              <div style={{ fontWeight: 700, color: "#fff" }}>{u.followers?.length || 0}</div>
              <div>urmăritori</div>
            </div>
            {!isMe && (
              <button onClick={() => handleFollow(u._id)} style={{ padding: "7px 16px", borderRadius: 20, border: `1px solid ${isFollowing ? "#333" : "#e91e8c"}`, background: isFollowing ? "transparent" : "#e91e8c", color: isFollowing ? "#888" : "#fff", fontWeight: 600, cursor: "pointer", fontSize: 12, whiteSpace: "nowrap" }}>
                {isFollowing ? "Urmărești" : "Urmărește"}
              </button>
            )}
          </div>
        );
      })}
    </div>
  );
}

export function EventsPage() {
  const events = [
    { id: 1, title: "Drag Race Event", date: "25", month: "IUN", time: "Sâmbătă, 20:00", participants: 32, icon: "🏎️", color: "#e91e8c", desc: "Cea mai rapidă mașină câștigă! Locație: Industrial District." },
    { id: 2, title: "Party la Maze Bank", date: "28", month: "IUN", time: "Vineri, 21:00", participants: 18, icon: "🎉", color: "#9b59b6", desc: "Petrecere pe acoperișul Maze Bank. DJ live, prize pool 50k$." },
    { id: 3, title: "Vânătoare de Bounty", date: "5", month: "IUL", time: "Duminică, 18:00", participants: 24, icon: "🎯", color: "#e67e22", desc: "3 jucători cu bounty activ. Primul care îi prindem câștigă!" },
    { id: 4, title: "Campionat Fotbal LS", date: "10", month: "IUL", time: "Sâmbătă, 17:00", participants: 44, icon: "⚽", color: "#27ae60", desc: "Turneu 5v5 pe stadionul din LS. Înregistrare obligatorie." },
    { id: 5, title: "Car Show Vespucci", date: "15", month: "IUL", time: "Duminică, 19:00", participants: 30, icon: "🚗", color: "#3498db", desc: "Expozitie auto. Cei mai buni 3 câștigă premii speciale!" },
  ];

  return (
    <div style={{ padding: "16px" }}>
      <div style={{ fontWeight: 700, fontSize: 18, marginBottom: 16 }}>Evenimente viitoare</div>
      {events.map(ev => (
        <div key={ev.id} style={{ background: "#1a1a1a", borderRadius: 14, padding: "16px", marginBottom: 12, border: "1px solid #222" }}>
          <div style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
            <div style={{ background: "#111", borderRadius: 10, padding: "8px 12px", textAlign: "center", minWidth: 52, border: `1px solid ${ev.color}44` }}>
              <div style={{ fontSize: 10, color: ev.color, fontWeight: 700, letterSpacing: 1 }}>{ev.month}</div>
              <div style={{ fontSize: 22, fontWeight: 800, color: "#fff" }}>{ev.date}</div>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 700, fontSize: 16 }}>{ev.icon} {ev.title}</div>
              <div style={{ fontSize: 13, color: "#888", marginTop: 4 }}>📅 {ev.time}</div>
              <div style={{ fontSize: 12, color: "#666", marginTop: 2 }}>👥 {ev.participants} participanți</div>
              <div style={{ fontSize: 13, color: "#aaa", marginTop: 8, lineHeight: 1.5 }}>{ev.desc}</div>
            </div>
          </div>
          <button style={{ marginTop: 12, width: "100%", padding: "9px", borderRadius: 10, border: `1px solid ${ev.color}`, background: "transparent", color: ev.color, fontWeight: 600, cursor: "pointer", fontSize: 13 }}>
            Participă la eveniment
          </button>
        </div>
      ))}
    </div>
  );
}