"use client";

import { useEffect, useState, type FormEvent } from "react";
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  Timestamp,
} from "firebase/firestore";
import FadeIn from "./FadeIn";
import { getFirebaseDb } from "@/lib/firebase";
import { guestbookCollectionName } from "@/lib/weddingInfo";
import { sha256 } from "@/lib/hash";
import { useToast } from "@/context/ToastContext";

interface GuestbookEntry {
  id: string;
  name: string;
  password: string; // 해시된 값
  message: string;
  createdAt: Timestamp | null;
}

export default function GuestBookSection() {
  const { showToast } = useToast();
  const [entries, setEntries] = useState<GuestbookEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<string | null>(null);
  const [deletePassword, setDeletePassword] = useState("");

  useEffect(() => {
    try {
      const db = getFirebaseDb();
      const q = query(collection(db, guestbookCollectionName), orderBy("createdAt", "desc"));
      const unsub = onSnapshot(
        q,
        (snapshot) => {
          const list: GuestbookEntry[] = snapshot.docs.map((d) => {
            const data = d.data();
            return {
              id: d.id,
              name: data.name ?? "",
              password: data.password ?? "",
              message: data.message ?? "",
              createdAt: data.createdAt ?? null,
            };
          });
          setEntries(list);
          setLoading(false);
        },
        () => setLoading(false)
      );
      return () => unsub();
    } catch {
      setLoading(false);
    }
  }, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !password.trim() || !message.trim()) {
      showToast("이름, 비밀번호, 메시지를 모두 입력해주세요");
      return;
    }
    setSubmitting(true);
    try {
      const db = getFirebaseDb();
      const hashed = await sha256(password);
      await addDoc(collection(db, guestbookCollectionName), {
        name: name.trim(),
        password: hashed,
        message: message.trim(),
        createdAt: serverTimestamp(),
      });
      setName("");
      setPassword("");
      setMessage("");
      showToast("방명록이 등록되었습니다");
    } catch {
      showToast("등록 중 오류가 발생했습니다");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!deletePassword.trim()) return;
    try {
      const target = entries.find((en) => en.id === id);
      if (!target) return;
      const hashed = await sha256(deletePassword);
      if (hashed !== target.password) {
        showToast("비밀번호가 일치하지 않습니다");
        return;
      }
      const db = getFirebaseDb();
      await deleteDoc(doc(db, guestbookCollectionName, id));
      showToast("삭제되었습니다");
      setDeleteTarget(null);
      setDeletePassword("");
    } catch {
      showToast("삭제 중 오류가 발생했습니다");
    }
  };

  return (
    <section className="bg-[#f2f8ed] px-6 py-16">
      <FadeIn>
        <p className="text-center font-mono text-xs tracking-[0.25em] text-[#5c7a3a]">
          GUEST BOOK
        </p>
        <h2 className="mt-2 text-center font-serif text-2xl italic text-[#2c2c24]">
          축하의 마음을 남겨주세요
        </h2>
      </FadeIn>

      <FadeIn delay={100}>
        <form onSubmit={handleSubmit} className="mt-8 rounded-2xl bg-white p-5 shadow-sm">
          <div className="flex gap-2">
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="이름"
              maxLength={20}
              className="w-1/2 rounded-lg border border-[#e0e6d8] bg-[#f8fbf4] px-3 py-2 text-sm outline-none focus:border-[#a8d96c]"
            />
            <input
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="비밀번호"
              type="password"
              maxLength={20}
              className="w-1/2 rounded-lg border border-[#e0e6d8] bg-[#f8fbf4] px-3 py-2 text-sm outline-none focus:border-[#a8d96c]"
            />
          </div>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="따뜻한 축하 메시지를 남겨주세요"
            rows={3}
            maxLength={300}
            className="mt-2 w-full resize-none rounded-lg border border-[#e0e6d8] bg-[#f8fbf4] px-3 py-2 text-sm outline-none focus:border-[#a8d96c]"
          />
          <button
            type="submit"
            disabled={submitting}
            className="mt-3 w-full rounded-lg bg-[#a8d96c] py-2.5 text-sm font-medium text-[#20301a] transition-opacity disabled:opacity-60"
          >
            {submitting ? "등록 중..." : "메시지 남기기"}
          </button>
        </form>
      </FadeIn>

      <div className="mt-6 flex flex-col gap-3">
        {loading && (
          <p className="text-center text-sm text-[#8a8a7a]">방명록을 불러오는 중...</p>
        )}
        {!loading && entries.length === 0 && (
          <p className="text-center text-sm text-[#8a8a7a]">
            아직 등록된 메시지가 없습니다. 첫 번째 축하 메시지를 남겨주세요.
          </p>
        )}
        {entries.map((entry) => (
          <div key={entry.id} className="rounded-xl bg-white/70 p-4">
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold text-[#2c2c24]">{entry.name}</p>
              <button
                type="button"
                onClick={() => setDeleteTarget(deleteTarget === entry.id ? null : entry.id)}
                className="text-xs text-[#a0a090]"
              >
                삭제
              </button>
            </div>
            <p className="mt-1.5 text-sm leading-relaxed text-[#4a4a3e]">{entry.message}</p>

            {deleteTarget === entry.id && (
              <div className="mt-2 flex gap-2">
                <input
                  type="password"
                  value={deletePassword}
                  onChange={(e) => setDeletePassword(e.target.value)}
                  placeholder="비밀번호 확인"
                  className="flex-1 rounded-lg border border-[#e0e6d8] px-3 py-1.5 text-xs outline-none focus:border-[#a8d96c]"
                />
                <button
                  type="button"
                  onClick={() => handleDelete(entry.id)}
                  className="rounded-lg bg-[#2c2c24] px-3 py-1.5 text-xs text-white"
                >
                  확인
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
