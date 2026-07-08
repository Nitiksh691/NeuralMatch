"use client";

import { useState } from "react";
import { useAuthStore } from "@/store/authStore";
import api from "@/lib/axios";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Loader2 } from "lucide-react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const login = useAuthStore((state) => state.login);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await api.post("/auth/login", { email, password });
      login(res.data.token, res.data.user);
      router.push("/feed");
    } catch (err: any) {
      setError(err.response?.data?.error || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4" style={{ backgroundColor: '#f5f5f5' }}>
      <div className="w-full max-w-md">
        <div className="p-6 rounded" style={{ backgroundColor: '#ffffff', border: '2px solid #999999', borderRight: '2px solid #ffffff', borderBottom: '2px solid #ffffff' }}>
          {/* Header */}
          <div className="text-center mb-6 pb-4" style={{ borderBottom: '2px solid #cccccc' }}>
            <h1 className="text-3xl font-bold" style={{ color: '#000080', fontFamily: 'Georgia, serif' }}>
              🔐 Login
            </h1>
            <p className="text-sm mt-2" style={{ color: '#666666' }}>Welcome back to DD Social</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="text-xs font-bold uppercase block mb-2" style={{ color: '#333333' }}>
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={{
                  backgroundColor: '#ffffff',
                  borderColor: '#dfdfdf #808080 #808080 #dfdfdf',
                  color: '#000000',
                  padding: '6px',
                  borderRadius: '2px',
                  border: '2px solid',
                  fontFamily: 'Trebuchet MS, sans-serif',
                  fontSize: '14px',
                  width: '100%'
                }}
                placeholder="your@email.com"
                required
              />
            </div>
            <div>
              <label className="text-xs font-bold uppercase block mb-2" style={{ color: '#333333' }}>
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={{
                  backgroundColor: '#ffffff',
                  borderColor: '#dfdfdf #808080 #808080 #dfdfdf',
                  color: '#000000',
                  padding: '6px',
                  borderRadius: '2px',
                  border: '2px solid',
                  fontFamily: 'Trebuchet MS, sans-serif',
                  fontSize: '14px',
                  width: '100%'
                }}
                placeholder="••••••••"
                required
              />
            </div>

            {error && <p className="text-sm text-center font-bold" style={{ color: '#ff0000' }}>{error}</p>}

            <button
              type="submit"
              disabled={loading}
              style={{
                background: loading ? '#cccccc' : 'linear-gradient(180deg, #ffff00 0%, #ffcc00 100%)',
                color: '#000080',
                border: '2px solid',
                borderColor: loading ? '#999999' : '#dfdfdf #808080 #808080 #dfdfdf',
                cursor: loading ? 'not-allowed' : 'pointer',
                padding: '8px 12px',
                borderRadius: '4px',
                fontWeight: 'bold',
                fontSize: '14px',
                width: '100%',
                marginTop: '12px',
                fontFamily: 'Trebuchet MS, sans-serif',
                textShadow: '1px 1px 0px rgba(255, 255, 255, 0.8)',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                gap: '8px',
              }}
              onMouseOver={(e) => {
                if (!loading) {
                  e.currentTarget.style.background = 'linear-gradient(180deg, #ffff00 0%, #ffdd00 100%)';
                }
              }}
              onMouseOut={(e) => {
                if (!loading) {
                  e.currentTarget.style.background = 'linear-gradient(180deg, #ffff00 0%, #ffcc00 100%)';
                }
              }}
            >
              {loading && <Loader2 className="animate-spin" size={16} />}
              Sign In
            </button>
          </form>

          <p className="text-center mt-4 text-sm" style={{ color: '#333333' }}>
            Don&apos;t have an account?{" "}
            <Link href="/register" style={{ color: '#0066cc', textDecoration: 'underline' }} onMouseOver={(e) => e.currentTarget.style.color = '#ff1493'} onMouseOut={(e) => e.currentTarget.style.color = '#0066cc'}>
              Sign up here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
