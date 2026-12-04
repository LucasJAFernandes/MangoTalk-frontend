"use client";
import { type ReactNode, useEffect, useState } from "react";
import { validateToken } from "../actions/auth";
import { useRouter } from "next/navigation";
import { DashboardShell } from "@/components/templates/DashboardShell";
import { UserProvider } from "@/contexts/UserContext";
import { SocketProvider } from "@/contexts/SocketContext";
import { VoiceCallProvider } from "@/contexts/VoiceCallContext";
import type { User } from "@/contexts/UserContext";
export default function DashboardLayout({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [userData, setUserData] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(false);
  const [modalEdit, setModalEdit] = useState(false);

  useEffect(() => {
    async function checkAuth() {
      try {
        const userResult = await validateToken();
        if (!userResult.success || !userResult.data) {
          router.push("/auth");
        } else {
          setUserData(userResult.data);
        }
      } catch {
        router.push("/auth");
      } finally {
        setLoading(false);
      }
    }
    checkAuth();
  }, [router]);

  if (loading) {
    return (
      <div className="flex h-screen w-full items-center justify-center dark:bg-[#0f0f0f] bg-[#f5f5f0]">
        <p className="text-sm dark:text-gray-400 text-gray-500">A verificar sessão...</p>
      </div>
    );
  }

  if (!userData) return null;

  return (
    <UserProvider user={userData}>
      <SocketProvider>
        <VoiceCallProvider>
          <DashboardShell
            modalOpen={modal}
            editModalOpen={modalEdit}
            onModalChange={setModal}
            onEditModalChange={setModalEdit}
            onEditClick={() => setModalEdit(true)}
          >
            {children}
          </DashboardShell>
        </VoiceCallProvider>
      </SocketProvider>
    </UserProvider>
  );
}